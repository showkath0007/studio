
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icons } from '@/components/icons';
import { useAuth, useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { doc, getDoc } from 'firebase/firestore';

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && user) {
      const userProfileRef = doc(firestore, 'users', user.uid);
      getDoc(userProfileRef).then((docSnap) => {
        if (docSnap.exists()) {
          router.replace('/dashboard');
        } else {
          router.replace('/welcome');
        }
      });
    }
  }, [user, isUserLoading, router, firestore]);

  const handleLogin = () => {
    initiateAnonymousSignIn(auth);
  };

  if (isUserLoading || user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Icons.logo className="h-16 w-16 animate-pulse text-primary" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <Icons.logo className="mx-auto h-12 w-12 text-primary" />
          <CardTitle className="mt-4 font-headline text-2xl">
            Welcome to Klaryntis
          </CardTitle>
          <CardDescription>
            Start your journey of growth and clarity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleLogin} className="w-full">
            Sign in Anonymously
          </Button>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            More sign-in options will be available soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
