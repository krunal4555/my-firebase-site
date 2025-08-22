
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { ArrowRight, Building2, KeyRound } from 'lucide-react';

export default function LoginPage() {
  const [step, setStep] = useState<'enter-mobile' | 'enter-otp'>('enter-mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length < 10) {
      toast({ title: "Invalid Mobile Number", description: "Please enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setStep('enter-otp');
      setIsLoading(false);
      toast({ title: "OTP Sent", description: "An OTP has been sent to your mobile number." });
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') { // Mock OTP
      toast({ title: "Invalid OTP", description: "The OTP you entered is incorrect.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      localStorage.setItem('amc-hall-token', 'true');
      toast({ title: "Login Successful", description: "Welcome back!" });
      router.push('/');
    }, 1000);
  };

  return (
    <div className="container mx-auto flex items-center justify-center min-h-[80vh] py-8">
      <Card className="w-full max-w-md shadow-2xl">
        {step === 'enter-mobile' ? (
          <form onSubmit={handleSendOtp}>
            <CardHeader className="text-center">
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                    <Building2 className="w-8 h-8 text-primary" />
                </div>
              <CardTitle className="font-headline text-2xl">Login</CardTitle>
              <CardDescription>Enter your mobile number to receive an OTP.</CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number</Label>
                <Input 
                  id="mobile" 
                  type="tel" 
                  placeholder="9876543210" 
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  required 
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-2 p-4 sm:p-6">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send OTP"}
                <ArrowRight />
              </Button>
               <p className="text-xs text-center text-muted-foreground">
                For booking, proceed to the{' '}
                <Button variant="link" asChild className="p-0 h-auto">
                    <Link href="/online-booking">Online Booking page</Link>
                </Button>.
              </p>
            </CardFooter>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <CardHeader className="text-center">
                 <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                    <Building2 className="w-8 h-8 text-primary" />
                </div>
              <CardTitle className="font-headline text-2xl">Verify OTP</CardTitle>
              <CardDescription>Enter the 6-digit OTP sent to +91 {mobile}.</CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <div className="space-y-2">
                <Label htmlFor="otp">One-Time Password</Label>
                <Input 
                  id="otp" 
                  type="text" 
                  placeholder="123456" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  required 
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 p-4 sm:p-6">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify & Login"}
                <KeyRound />
              </Button>
              <Button variant="link" size="sm" onClick={() => setStep('enter-mobile')}>
                Change mobile number
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
}
