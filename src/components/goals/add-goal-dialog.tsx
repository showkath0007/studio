
'use client';

import { useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PlusCircle, Trash2 } from 'lucide-react';
import type { Goal } from '@/lib/types';

const longTermCategories = [
  'Career & Education',
  'Financial',
  'Health & Fitness',
  'Personal Development',
  'Relationships & Social',
  'Lifestyle & Hobbies',
  'Spiritual & Mental Well-being',
  'Other',
];

const dailyCategories = [
  'Health & Fitness',
  'Work & Productivity',
  'Learning & Growth',
  'Finance',
  'Personal & Mental Wellness',
  'Social & Relationships',
  'Passion & Creativity',
  'Other',
];

const goalSchema = z.object({
  title: z.string().min(3, 'Goal title must be at least 3 characters long.'),
  type: z.enum(['long-term', 'daily']),
  category: z.string().min(1, 'Please select a category.'),
  tasks: z.array(z.object({ text: z.string().min(1, 'Task cannot be empty.') })),
});

type GoalFormValues = z.infer<typeof goalSchema>;

interface AddGoalDialogProps {
  children: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddGoal: (newGoal: Goal) => void;
}

export default function AddGoalDialog({
  children,
  open,
  onOpenChange,
  onAddGoal,
}: AddGoalDialogProps) {
  const form = useForm<GoalFormValues>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      title: '',
      type: 'long-term',
      category: '',
      tasks: [{ text: '' }],
    },
  });

  useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'tasks',
  });

  const goalType = form.watch('type');

  const onSubmit = (values: GoalFormValues) => {
    const newGoal: Goal = {
      id: `g${Date.now()}`,
      progress: 0,
      ...values,
      tasks: values.tasks.map((task, index) => ({
        id: `t${Date.now()}${index}`,
        text: task.text,
        completed: false,
      })),
    };
    onAddGoal(newGoal);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create a New Goal</DialogTitle>
          <DialogDescription>
            Define your new ambition and the steps to achieve it.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Goal Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Learn Next.js" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Goal Type</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={(value) => {
                        field.onChange(value);
                        form.setValue('category', ''); // Reset category on type change
                      }}
                      defaultValue={field.value}
                      className="flex space-x-4"
                    >
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="long-term" />
                        </FormControl>
                        <FormLabel className="font-normal">Long-term</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-2 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="daily" />
                        </FormControl>
                        <FormLabel className="font-normal">Daily</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {(goalType === 'long-term'
                        ? longTermCategories
                        : dailyCategories
                      ).map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel>Tasks / Milestones</FormLabel>
              <div className="space-y-2 pt-2">
                {fields.map((field, index) => (
                  <FormField
                    key={field.id}
                    control={form.control}
                    name={`tasks.${index}.text`}
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center gap-2">
                          <FormControl>
                            <Input placeholder={`Task ${index + 1}`} {...field} />
                          </FormControl>
                          {fields.length > 1 && (
                             <Button
                             type="button"
                             variant="ghost"
                             size="icon"
                             onClick={() => remove(index)}
                           >
                             <Trash2 className="h-4 w-4" />
                           </Button>
                          )}
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => append({ text: '' })}
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Task
                </Button>
              </div>
            </div>

            <DialogFooter>
              <Button type="submit">Create Goal</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
