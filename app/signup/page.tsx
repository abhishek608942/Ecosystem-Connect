'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { UserPlus } from 'lucide-react';
import { User } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase/non-blocking-updates';


const formSchema = z.object({
  firstName: z.string().min(2, {message: "First name must be at least 2 characters."}),
  lastName: z.string().min(2, {message: "Last name must be at least 2 characters."}),
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type FormData = z.infer<typeof formSchema>;

async function createUserProfile(firestore: any, user: User, data: FormData) {
    if (!firestore || !user) return;

    const userProfileRef = doc(firestore, `userProfiles`, user.uid);
    const userProfileData = {
        id: user.uid,
        userId: user.uid,
        bio: "Welcome to Ecosystem Connect! Please update your bio.",
        contactInformation: user.email,
        expertiseTags: ["new-user"]
    };
    setDocumentNonBlocking(userProfileRef, userProfileData, { merge: true });

    const userRef = doc(firestore, 'users', user.uid);
    const userData = {
        id: user.uid,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        role: "Startup", // Default role
        profileId: user.uid,
    };
    setDocumentNonBlocking(userRef, userData, { merge: true });
}


export default function SignupPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [formData, setFormData] = useState<FormData | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
  });

  function onSubmit(values: FormData) {
    setFormData(values);
    initiateEmailSignUp(auth, values.email, values.password);
  }

  useEffect(() => {
    if (!isUserLoading && user && formData) {
      createUserProfile(firestore, user, formData).then(() => {
        router.push('/dashboard');
      });
    } else if (!isUserLoading && user && !formData) {
      router.push('/dashboard');
    }
  }, [user, isUserLoading, router, firestore, formData]);

  if (isUserLoading || user) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }


  return (
    <div className="flex justify-center items-center py-12">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center">
           <div className="flex justify-center mb-4">
              <UserPlus className="h-10 w-10 text-primary"/>
          </div>
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>Join Ecosystem Connect today.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
               <div className="flex space-x-4">
                 <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                    <FormItem className="flex-1">
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                        <Input placeholder="John" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                    <FormItem className="flex-1">
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                        <Input placeholder="Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="name@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                Sign Up
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
