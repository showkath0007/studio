
'use client';

import { usePathname, useRouter } from 'next/navigation';
import { TrendingUp, Trophy, LayoutDashboard, Settings, Target, Heart, BookOpen } from 'lucide-react';
import { useEffect } from 'react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PointsProvider, PointsDisplay } from '@/components/points/points-provider';
import { ConfettiProvider } from '@/components/points/confetti-provider';
import { ThemeProvider } from '@/components/theme/theme-provider';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import { FinanceProvider } from '@/components/finance/finance-provider';
import { MoodTracker } from '@/components/mood/mood-tracker';
import { GoalsProvider } from '@/components/goals/goals-provider';
import { HobbiesProvider } from '@/components/hobbies/hobbies-provider';
import { StudyProvider } from '@/components/study/study-provider';
import PageTransition from '@/components/page-transition';
import { FirebaseClientProvider, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useDoc } from '@/firebase/firestore/use-doc';

function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(
    () => (user ? doc(firestore, 'users', user.uid) : null),
    [firestore, user]
  );
  const { data: userProfile } = useDoc(userProfileRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [isUserLoading, user, router]);

  const navItems = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-sky-500' },
    { href: '/goals', label: 'Goals', icon: Target, color: 'text-red-500' },
    { href: '/study', label: 'Study', icon: BookOpen, color: 'text-green-500' },
    { href: '/finance', label: 'Finance', icon: TrendingUp, color: 'text-amber-500' },
    { href: '/hobbies', label: 'Hobbies', icon: Heart, color: 'text-rose-500' },
    { href: '/leaderboard', label: 'Leaderboard', icon: Trophy, color: 'text-purple-500' },
    { href: '/settings', label: 'Settings', icon: Settings, color: 'text-slate-500' },
  ];

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Icons.logo className="h-16 w-16 animate-pulse text-primary" />
      </div>
    );
  }

  const displayName = userProfile?.name || 'User';
  const displayEmail = user.email || 'user@klaryntis.com';

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <PointsProvider>
        <ConfettiProvider>
          <FinanceProvider>
            <GoalsProvider>
              <HobbiesProvider>
                <StudyProvider>
                  <SidebarProvider>
                    <Sidebar>
                      <SidebarHeader>
                        <div className="flex items-center gap-2 px-2">
                          <Icons.logo className="h-8 w-8 text-primary" />
                          <span className="text-xl font-semibold font-headline">
                            Klaryntis
                          </span>
                        </div>
                      </SidebarHeader>
                      <SidebarContent>
                        <SidebarMenu>
                          {navItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                              <SidebarMenuButton
                                asChild
                                isActive={pathname.startsWith(item.href)}
                                tooltip={{
                                  children: item.label,
                                  side: 'right',
                                  align: 'center',
                                }}
                              >
                                <a href={item.href}>
                                  <item.icon className={`transition-transform duration-300 group-hover/menu-item:scale-110 ${item.color}`} />
                                  <span>{item.label}</span>
                                </a>
                              </SidebarMenuButton>
                            </SidebarMenuItem>
                          ))}
                        </SidebarMenu>
                      </SidebarContent>
                      <SidebarFooter>
                        <div className="flex items-center gap-3 p-2">
                          <Avatar className="h-9 w-9">
                            <AvatarImage
                              src={user.photoURL || `https://picsum.photos/seed/${user.uid}/100/100`}
                              data-ai-hint="person face"
                            />
                            <AvatarFallback>{displayName.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col overflow-hidden">
                            <span className="text-sm font-medium truncate">{displayName}</span>
                            <span className="text-xs text-muted-foreground truncate">
                              {displayEmail}
                            </span>
                          </div>
                        </div>
                      </SidebarFooter>
                    </Sidebar>
                    <SidebarInset>
                      <div className="flex flex-col h-screen">
                        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-card/80 px-4 backdrop-blur-sm shrink-0 lg:h-[60px] lg:px-6">
                          <SidebarTrigger className="md:hidden" />
                          <div className="w-full flex-1">
                            {/* Future top bar content can go here */}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="hidden text-sm font-medium sm:inline-block">Hello, {displayName}!</span>
                          </div>
                          <ThemeToggle />
                          <MoodTracker />
                          <PointsDisplay />
                        </header>
                        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
                          <PageTransition>{children}</PageTransition>
                        </main>
                      </div>
                    </SidebarInset>
                  </SidebarProvider>
                </StudyProvider>
              </HobbiesProvider>
            </GoalsProvider>
          </FinanceProvider>
        </ConfettiProvider>
      </PointsProvider>
    </ThemeProvider>
  );
}


export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FirebaseClientProvider>
      <AppLayoutContent>{children}</AppLayoutContent>
    </FirebaseClientProvider>
  );
}
