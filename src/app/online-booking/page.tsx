
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { KeyRound, RefreshCw, Send, FileText } from 'lucide-react';

const Captcha = () => {
    const [captcha, setCaptcha] = useState(generateCaptcha());

    function generateCaptcha() {
        return Math.random().toString(36).substring(2, 8).toUpperCase();
    }

    return (
        <div className="flex items-center gap-2 sm:gap-4">
            <div className="bg-gray-200 w-full max-w-[120px] sm:max-w-[150px] text-center py-2 rounded-md tracking-[0.2em] font-bold text-lg select-none">
                {captcha}
            </div>
            <Button type="button" variant="outline" size="icon" onClick={() => setCaptcha(generateCaptcha())}>
                <RefreshCw className="w-5 h-5"/>
            </Button>
        </div>
    );
};


export default function OnlineBookingPage() {
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [formData, setFormData] = useState({
      name: '',
      mobile: '',
      email: '',
      captcha: ''
  });
   const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  }

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.mobile.length < 10) {
      toast({ title: "Invalid Mobile Number", description: "Please enter a valid 10-digit mobile number.", variant: "destructive" });
      return;
    }
     if (formData.name.length < 2) {
      toast({ title: "Invalid Name", description: "Please enter your full name.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setStep('otp');
      setIsLoading(false);
      toast({ title: "OTP Sent", description: `An OTP has been sent to ${formData.mobile}.` });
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
      localStorage.setItem('applicantName', formData.name);
      toast({ title: "Application Submitted!", description: "Your booking request has been submitted. You will be notified about the lucky draw results." });
      router.push('/dashboard');
    }, 1000);
  };

  return (
    <div className="container mx-auto flex items-center justify-center min-h-[80vh] py-8">
      <Card className="w-full max-w-lg shadow-2xl">
        {step === 'details' ? (
          <form onSubmit={handleSendOtp}>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                  <FileText className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Hall Booking Application</CardTitle>
              <CardDescription>Enter your details to start the booking process.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-4 sm:px-8">
              <div className="space-y-2">
                <Label htmlFor="name">Applicant Name <span className="text-red-500">*</span></Label>
                <Input id="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile">Applicant Mobile No. <span className="text-red-500">*</span></Label>
                <Input id="mobile" type="tel" value={formData.mobile} onChange={(e) => setFormData(p => ({...p, mobile: e.target.value.replace(/\D/g, '').slice(0, 10)}))} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Applicant Email Address</Label>
                <Input id="email" type="email" value={formData.email} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                 <Label htmlFor="captcha">Enter Captcha <span className="text-red-500">*</span></Label>
                 <div className="flex items-center gap-2 sm:gap-4">
                    <Input id="captcha" value={formData.captcha} onChange={handleChange} required />
                    <Captcha />
                 </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 sm:p-8">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send OTP"}
                <Send />
              </Button>
            </CardFooter>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <CardHeader className="text-center">
               <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit mb-4">
                  <KeyRound className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Verify OTP</CardTitle>
              <CardDescription>Enter the 6-digit OTP sent to +91 {formData.mobile}.</CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-8">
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
            <CardFooter className="flex flex-col gap-4 p-4 sm:p-8">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Verify & Submit"}
                <KeyRound />
              </Button>
              <Button variant="link" size="sm" onClick={() => setStep('details')}>
                Go back
              </Button>
            </CardFooter>
          </form>
        )}
      </Card>
    </div>
  );
}
