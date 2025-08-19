"use client";

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { format } from 'date-fns';
import type { Hall } from '@/lib/halls';
import { shifts } from '@/lib/halls';

interface BookingDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  hall: Hall;
  date: Date;
}

export default function BookingDialog({ isOpen, onOpenChange, hall, date }: BookingDialogProps) {
  const [selectedShift, setSelectedShift] = useState<(typeof shifts)[number]>('Morning');
  const [otp, setOtp] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const { toast } = useToast();

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp !== '123456') { // Mock OTP validation
      toast({ variant: 'destructive', title: 'Invalid OTP', description: 'Please enter the correct OTP to confirm.' });
      return;
    }
    setIsConfirming(true);
    // Simulate booking confirmation
    setTimeout(() => {
      toast({
        title: 'Booking Confirmed!',
        description: `${hall.name} has been booked for ${format(date, 'MMMM do, yyyy')} (${selectedShift} shift).`,
      });
      setIsConfirming(false);
      onOpenChange(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleConfirm}>
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Confirm Booking</DialogTitle>
            <DialogDescription>
              You are booking <strong>{hall.name}</strong> for <strong>{format(date, 'MMMM do, yyyy')}</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label>Select Shift</Label>
              <RadioGroup value={selectedShift} onValueChange={(val) => setSelectedShift(val as any)}>
                <div className="flex items-center space-x-4">
                    {shifts.map(shift => (
                        <div key={shift} className="flex items-center space-x-2">
                            <RadioGroupItem value={shift} id={`shift-${shift}`} />
                            <Label htmlFor={`shift-${shift}`}>{shift}</Label>
                        </div>
                    ))}
                </div>
              </RadioGroup>
            </div>
            <div className="space-y-2">
              <Label htmlFor="otp">Enter OTP to Confirm</Label>
              <Input
                id="otp"
                placeholder="Enter 6-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
              <p className="text-xs text-muted-foreground">An OTP has been sent to your registered mobile number.</p>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
            <Button type="submit" disabled={isConfirming}>
              {isConfirming ? 'Confirming...' : 'Confirm Booking'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
