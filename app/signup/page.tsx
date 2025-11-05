
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription as UiCardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { Facebook, Linkedin } from 'lucide-react';

const formSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(8, { message: 'Password must be at least 8 characters.' }),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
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

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.386-7.439-7.574s3.344-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.85l3.25-3.138C18.189 1.186 15.479 0 12.24 0 5.48 0 0 5.48 0 12.24s5.48 12.24 12.24 12.24c6.885 0 12.015-4.82 12.015-12.24 0-.777-.07-1.524-.195-2.235H12.24z" />
  </svg>
);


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
      confirmPassword: '',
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
      <div className="flex justify-center items-center h-full">
        <div className="text-center">
          <p>Loading...</p>
        </div>
      </div>
    );
  }


  return (
    <div className="flex justify-center items-center py-12">
      <Card className="w-full max-w-lg shadow-lg">
        <CardHeader className="text-center">
          <h1 className="text-4xl font-bold">Create Account</h1>
          <div className="flex justify-center space-x-4 pt-4">
            <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
              <Facebook className="h-6 w-6" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
              <GoogleIcon className="h-6 w-6" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
              <Linkedin className="h-6 w-6" />
            </Button>
          </div>
          <UiCardDescription className="pt-4">or use your email for registration</UiCardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                    <FormItem className="flex-1">
                        <FormControl>
                        <Input placeholder="First Name" {...field} className="bg-muted/30 border-0 h-12 px-4" />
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
                        <FormControl>
                        <Input placeholder="Last Name" {...field} className="bg-muted/30 border-0 h-12 px-4" />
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
                    <FormControl>
                      <Input placeholder="Email" {...field} className="bg-muted/30 border-0 h-12 px-4" />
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
                    <FormControl>
                      <Input type="password" placeholder="Create Password" {...field} className="bg-muted/30 border-0 h-12 px-4" />
                    </FormControl>
                    <FormDescription className="text-right text-xs pr-1">
                      Minimum 8 characters
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input type="password" placeholder="Confirm Password" {...field} className="bg-muted/30 border-0 h-12 px-4" />
                    </FormControl>
                    <FormDescription className="text-right text-xs pr-1">
                      Confirm password
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button 
                  type="submit" 
                  className="w-full h-12 text-base font-bold uppercase tracking-wider bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white"
              >
                Sign Up
              </Button>
            </form>
          </Form>
          <div className="mt-6 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline font-semibold text-primary">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
