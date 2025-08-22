
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';

const PaymentDetailRow = ({ label, value }: { label: string, value: string | number }) => (
    <>
        <div className="py-3 px-4 text-sm font-medium text-gray-600">{label}</div>
        <div className="py-3 px-4 text-sm text-gray-800">{value}</div>
    </>
);

export default function PaymentPage() {
    const router = useRouter();

    const handleConfirmPayment = () => {
        alert("Redirecting to payment gateway...");
        // In a real app, you would redirect to the payment gateway URL
    };

    return (
        <div className="min-h-[80vh] bg-gray-50 flex items-center justify-center py-12 px-4">
            <div className="w-full max-w-4xl mx-auto">
                <div className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold">Online Services</span> | <span>Common Payment</span>
                </div>
                <Card className="border-2 border-primary/50 shadow-lg">
                    <CardHeader className="bg-primary text-primary-foreground p-4">
                        <CardTitle className="text-center text-lg tracking-wider">PAYMENT CONFIRMATION</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="grid grid-cols-2 border-b">
                           <PaymentDetailRow label="Module Key" value="210825-044-01-00002" />
                           <PaymentDetailRow label="Payment Ref.No" value="14449234" />
                           <PaymentDetailRow label="Service Name" value="HALL BOOKING" />
                           <PaymentDetailRow label="Applicant Name" value="tre" />
                           <PaymentDetailRow label="Applicant Mobile No" value="9876543210" />
                           <PaymentDetailRow label="Charges (Rs.)" value="11620.00" />
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                               <div className="space-y-2">
                                 <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email ID</Label>
                                 <Input id="email" readOnly className="bg-gray-100" />
                               </div>
                                <div className="space-y-2">
                                 <Label htmlFor="mobile" className="text-sm font-medium text-gray-700">Mobile</Label>
                                 <Input id="mobile" defaultValue="9876543210" readOnly className="bg-gray-100" />
                               </div>
                            </div>
                             <div className="flex items-center space-x-6 pt-4">
                                <RadioGroup defaultValue="gateway1" className="flex items-center">
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="gateway1" id="gateway1" />
                                        <Label htmlFor="gateway1">Payment Gateway 1</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="gateway2" id="gateway2" />
                                        <Label htmlFor="gateway2">Payment Gateway 2</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            <p className="text-red-600 text-sm">
                                This are only Payment Gateway. All the banks are available after Confirm Payment.
                            </p>
                        </div>
                    </CardContent>
                    <CardFooter className="bg-gray-50 p-4 flex justify-center">
                         <Button onClick={handleConfirmPayment} size="lg">Confirm Payment</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}
