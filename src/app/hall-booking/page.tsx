
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronUp, UserCircle, LogOut, CalendarIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { hallCategories, halls, Hall, shifts, purposes } from '@/lib/halls';

const SidebarLink = ({ href, children, isActive, onClick }: { href: string; children: React.ReactNode; isActive: boolean; onClick: (href: string) => void }) => (
    <li>
        <Link href={href}
            onClick={(e) => {
                e.preventDefault();
                onClick(href);
            }}
            className={`block py-2 px-4 text-sm hover:bg-gray-200 ${isActive ? 'bg-white font-bold' : ''}`}>
            {children}
        </Link>
    </li>
);

const FormSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <Card>
        <CardHeader className="bg-secondary p-4">
            <CardTitle className="text-lg font-semibold text-secondary-foreground">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
            {children}
        </CardContent>
    </Card>
);

const FormField = ({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean }) => (
    <div className="flex flex-col space-y-2">
        <Label className="font-medium">
            {label} {required && <span className="text-red-500">*</span>}
        </Label>
        {children}
    </div>
);


export default function HallBookingPage() {
    const [activeLink, setActiveLink] = useState('/hall-booking');
    const [applicantName, setApplicantName] = useState('');
    const [fromDate, setFromDate] = useState<Date>();
    const [toDate, setToDate] = useState<Date>();
    const router = useRouter();

    const [selectedCategory, setSelectedCategory] = useState<string>(hallCategories[0]);
    const [availableHalls, setAvailableHalls] = useState<Hall[]>([]);
    const [selectedHallId, setSelectedHallId] = useState<string | undefined>(undefined);
    
    useEffect(() => {
        const hallsInCat = halls.filter(h => h.category === selectedCategory);
        setAvailableHalls(hallsInCat);
        if (hallsInCat.length > 0) {
          setSelectedHallId(hallsInCat[0].id);
        } else {
          setSelectedHallId(undefined);
        }
      }, [selectedCategory]);
    
    useEffect(() => {
        // When category changes, if there are available halls, set the first one as selected.
        if(availableHalls.length > 0 && !availableHalls.find(h => h.id === selectedHallId)) {
            setSelectedHallId(availableHalls[0].id);
        }
      }, [availableHalls, selectedHallId]);

    useEffect(() => {
        const name = localStorage.getItem('applicantName');
        if (name) {
            setApplicantName(name);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('applicantName');
        router.push('/');
    };
    
    const handleNavigation = (href: string) => {
        setActiveLink(href);
        router.push(href);
    };
    
    const handleDone = () => {
        router.push('/booking-confirmation');
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-100 font-sans">
            {/* Header */}
            <header className="bg-white shadow-md">
                <div className="container mx-auto px-4">
                    <div className="py-2 text-gray-600 text-sm hidden sm:block">Hall Booking System</div>
                    <div className="flex flex-col sm:flex-row justify-between items-center py-3 bg-primary text-primary-foreground -mx-4 px-4">
                        <h1 className="text-xl font-bold mb-2 sm:mb-0">GMC Hall Booking</h1>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <UserCircle />
                                <span>{applicantName || "Applicant"}</span>
                            </div>
                            <Button variant="ghost" size="sm" onClick={handleLogout} className="hover:bg-white/20">
                                <LogOut className="mr-2 h-4 w-4" />
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-grow container mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full md:w-1/4">
                        <Card>
                            <CardHeader className="p-3 bg-secondary">
                                <h2 className="font-bold text-center text-secondary-foreground">Hall</h2>
                            </CardHeader>
                            <CardContent className="p-0">
                                <nav>
                                    <ul className="space-y-1 py-1">
                                        <SidebarLink href="/" isActive={activeLink === '/'} onClick={handleNavigation}>• Hall Availability</SidebarLink>
                                        <SidebarLink href="/dashboard" isActive={activeLink === '/dashboard'} onClick={handleNavigation}>• Dashboard</SidebarLink>
                                        <SidebarLink href="/hall-booking" isActive={activeLink === '/hall-booking'} onClick={handleNavigation}>• Hall Booking</SidebarLink>
                                        <SidebarLink href="/charge-back-tracking" isActive={activeLink === '/charge-back-tracking'} onClick={handleNavigation}>• Charge Back Tracking</SidebarLink>
                                    </ul>
                                 </nav>
                            </CardContent>
                        </Card>
                    </aside>

                    {/* Content Area */}
                    <main className="w-full md:w-3/4 space-y-8">
                        <Card className="overflow-hidden">
                             <CardHeader className="bg-primary/10 flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 sm:p-6 gap-4">
                                <div>
                                    <CardTitle className="text-2xl font-headline text-primary">Hall Booking</CardTitle>
                                    <CardDescription className="text-red-600 font-semibold mt-1">Draw Registration is Open For Month &amp; Year 03-2026</CardDescription>
                                </div>
                                <div className="flex items-center space-x-4">
                                     <Label className="font-semibold shrink-0">Reg. Type <span className="text-red-500">*</span></Label>
                                    <RadioGroup defaultValue="normal" className="flex items-center">
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="normal" id="normal" />
                                            <Label htmlFor="normal">Normal</Label>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <RadioGroupItem value="draw" id="draw" />
                                            <Label htmlFor="draw">Draw</Label>
                                        </div>
                                    </RadioGroup>
                                </div>
                            </CardHeader>
                             <CardContent className="p-6 space-y-8">
                                    <FormSection title="Hall Details">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField label="Hall Category" required>
                                                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                                    <SelectContent>
                                                        {hallCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            </FormField>
                                            <FormField label="Hall Name" required>
                                                 <Select value={selectedHallId} onValueChange={setSelectedHallId} disabled={!availableHalls.length}>
                                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                                    <SelectContent>
                                                        {availableHalls.map(h => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            </FormField>
                                            <FormField label="Area Name">
                                                <Input defaultValue="Gandhinagar" readOnly/>
                                            </FormField>
                                            <div/>
                                            <FormField label="Booking From Date" required>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "w-full justify-start text-left font-normal",
                                                            !fromDate && "text-muted-foreground"
                                                        )}
                                                        >
                                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                                        {fromDate ? format(fromDate, "dd-MM-yyyy") : <span>Pick a date</span>}
                                                        </Button>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0">
                                                        <Calendar
                                                        mode="single"
                                                        selected={fromDate}
                                                        onSelect={setFromDate}
                                                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0)) || date > new Date("2030-01-01")}
                                                        initialFocus
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                            </FormField>
                                             <FormField label="Booking To Date" required>
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <Button
                                                        variant={"outline"}
                                                        className={cn(
                                                            "w-full justify-start text-left font-normal",
                                                            !toDate && "text-muted-foreground"
                                                        )}
                                                        >
                                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                                        {toDate ? format(toDate, "dd-MM-yyyy") : <span>Pick a date</span>}
                                                        </Button>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-auto p-0">
                                                        <Calendar
                                                        mode="single"
                                                        selected={toDate}
                                                        onSelect={setToDate}
                                                        disabled={(date) => date < new Date(new Date().setHours(0,0,0,0)) || date > new Date("2030-01-01")}
                                                        initialFocus
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                            </FormField>
                                             <FormField label="Purpose of Program" required>
                                                <Select>
                                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                                    <SelectContent>
                                                        {purposes.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            </FormField>
                                             <FormField label="Shift" required>
                                                <Select>
                                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                                    <SelectContent>
                                                        {shifts.map((shift, i) => <SelectItem key={shift} value={shift}>{`Shift-${i+1} (${shift})`}</SelectItem>)}
                                                    </SelectContent>
                                                </Select>
                                            </FormField>
                                            <FormField label="Is Professional Tax No. Available?">
                                                 <RadioGroup defaultValue="yes" className="flex items-center space-x-4 pt-2">
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="yes" id="tax-yes" />
                                                        <Label htmlFor="tax-yes">Yes</Label>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="no" id="tax-no" />
                                                        <Label htmlFor="tax-no">No</Label>
                                                    </div>
                                                </RadioGroup>
                                            </FormField>
                                            <FormField label="Professional Tax No.">
                                                <Input defaultValue="123456" />
                                            </FormField>
                                            <div className="flex flex-col space-y-2">
                                                <Label className="font-medium">Night Stay Required</Label>
                                                <div className="flex items-center space-x-4 pt-2">
                                                    <Checkbox id="night-stay" />
                                                    <Label htmlFor="night-stay" className="font-normal">Garba / Musical / Cultural</Label>
                                                </div>
                                            </div>
                                        </div>
                                    </FormSection>

                                    <FormSection title="Payment &amp; Fees Details">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                                             <FormField label="Application Fees"><Input readOnly defaultValue="20" /></FormField>
                                             <FormField label="Usage Fees"><Input readOnly defaultValue="75000" /></FormField>
                                             <FormField label="Night Stay Fees"><Input readOnly defaultValue="0" /></FormField>
                                             <FormField label="Deposit"><Input readOnly defaultValue="50000" /></FormField>
                                             <FormField label="Garba / Musical / Cultural Fees"><Input readOnly defaultValue="0" /></FormField>
                                             <FormField label="Administration Fees"><Input readOnly defaultValue="0" /></FormField>
                                             <FormField label="Safai Charges"><Input readOnly defaultValue="0" /></FormField>
                                             <FormField label="Total Amount"><Input readOnly defaultValue="75020" className="font-bold border-2 border-primary" /></FormField>
                                        </div>
                                    </FormSection>
                                    
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                        <FormSection title="Institute/Applicant Details">
                                            <Textarea className="mb-4 text-xs" rows={3} defaultValue="In case of refund (after usage of hall) is paid through payorder, in that case name entered in application form will be printed on payorder, so please apply with the same name which is required to be printed on payorder."/>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <FormField label="Applicant/Institute Name" required><Input /></FormField>
                                                <FormField label="Address Line 1" required><Input /></FormField>
                                                <FormField label="Address Line 2"><Input /></FormField>
                                                <FormField label="Address Line 3"><Input /></FormField>
                                                <FormField label="Pincode" required><Input /></FormField>
                                                <FormField label="Country" required><Select><SelectTrigger><SelectValue placeholder="India"/></SelectTrigger></Select></FormField>
                                                <FormField label="State" required><Select><SelectTrigger><SelectValue placeholder="Gujarat"/></SelectTrigger></Select></FormField>
                                                <FormField label="District" required><Select><SelectTrigger><SelectValue placeholder="Ahmedabad"/></SelectTrigger></Select></FormField>
                                                <FormField label="City" required><Select><SelectTrigger><SelectValue placeholder="Ahmedabad"/></SelectTrigger></Select></FormField>
                                                <FormField label="Mobile No." required><Input /></FormField>
                                            </div>
                                        </FormSection>

                                        <FormSection title="President Details">
                                             <div className="flex items-center space-x-2 mb-4">
                                                <Checkbox id="same-as-applicant" />
                                                <Label htmlFor="same-as-applicant" className="font-normal">Same as Institute/Applicant Details</Label>
                                            </div>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <FormField label="Applicant Name" required><Input /></FormField>
                                                <FormField label="President Name"><Input /></FormField>
                                                <FormField label="Address Line 1" required><Input /></FormField>
                                                <FormField label="Address Line 2"><Input /></FormField>
                                                <FormField label="Address Line 3"><Input /></FormField>
                                                <FormField label="Address Line 4"><Input /></FormField>
                                                <FormField label="Pincode" required><Input /></FormField>
                                                <FormField label="Country" required><Select><SelectTrigger><SelectValue placeholder="India"/></SelectTrigger></Select></FormField>
                                                <FormField label="State" required><Select><SelectTrigger><SelectValue placeholder="Gujarat"/></SelectTrigger></Select></FormField>
                                                <FormField label="District" required><Select><SelectTrigger><SelectValue placeholder="Ahmedabad"/></SelectTrigger></Select></FormField>
                                                <FormField label="City" required><Select><SelectTrigger><SelectValue placeholder="Ahmedabad"/></SelectTrigger></Select></FormField>
                                                <FormField label="Relation with Institute"><Input /></FormField>
                                                <FormField label="Telephone No."><Input /></FormField>
                                                <FormField label="Mobile No."><Input /></FormField>
                                            </div>
                                        </FormSection>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                         <FormSection title="Contract Details">
                                             <FormField label="Is given on Contract?">
                                                  <RadioGroup defaultValue="no" className="flex items-center space-x-4 pt-2">
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="yes" id="contract-yes" />
                                                        <Label htmlFor="contract-yes" className="font-normal">Yes</Label>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="no" id="contract-no" />
                                                        <Label htmlFor="contract-no" className="font-normal">No</Label>
                                                    </div>
                                                </RadioGroup>
                                             </FormField>
                                         </FormSection>
                                         <FormSection title="Program Details">
                                              <FormField label="No of Programs">
                                                  <Input />
                                              </FormField>
                                         </FormSection>
                                          <FormSection title="Rehearsal Details">
                                              <FormField label="Is AC required in Rehearsal?">
                                                  <RadioGroup defaultValue="no" className="flex items-center space-x-4 pt-2">
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="yes" id="ac-yes" />
                                                        <Label htmlFor="ac-yes" className="font-normal">Yes</Label>
                                                    </div>
                                                    <div className="flex items-center space-x-2">
                                                        <RadioGroupItem value="no" id="ac-no" />
                                                        <Label htmlFor="ac-no" className="font-normal">No</Label>
                                                    </div>
                                                </RadioGroup>
                                              </FormField>
                                          </FormSection>
                                    </div>

                                     <FormSection title="Stage Performance Details">
                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <FormField label="Stage Perform Institute Name"><Input /></FormField>
                                            <FormField label="Drama Name"><Input /></FormField>
                                            <FormField label="Stage Perform Description">
                                                <Textarea />
                                            </FormField>
                                         </div>
                                     </FormSection>

                                     <FormSection title="Bank Details For Refund">
                                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                              <FormField label="MICR Code"><Input /></FormField>
                                              <FormField label="IFSC Code" required><Input /></FormField>
                                              <FormField label="Bank Name" required><Input /></FormField>
                                              <FormField label="Branch Name" required><Input /></FormField>
                                              <FormField label="Bank Account Holder Name" required><Input /></FormField>
                                              <FormField label="Bank Account No" required><Input /></FormField>
                                          </div>
                                     </FormSection>

                                     <FormSection title="Documents for Hall User">
                                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                                             <FormField label="Name" required><Input /></FormField>
                                             <FormField label="Id Proof - Aadhar Card No./Pan Card No./Election Card No." required><Input /></FormField>
                                             <FormField label="Upload ID Proof Document"><Input type="file" /></FormField>
                                             <FormField label="Scan Copy of Declaration"><Input type="file" /></FormField>
                                         </div>
                                     </FormSection>
                                     
                                     <FormSection title="Declaration / બાંહેધરી પત્રક">
                                        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-3">
                                             <div className="flex items-start space-x-3">
                                                 <Checkbox id="declaration-check" className="mt-1" />
                                                 <Label htmlFor="declaration-check" className="text-sm text-gray-700 font-normal">
                                                    હું નીચે સહી કરનાર, મારા શ્રેષ્ઠ જ્ઞાન અને માન્યતા મુજબ જાહેર કરું છું કે ઉપરની વિગતો સાચી છે અને મેં અરજીપત્રકની તમામ શરતો વાંચી અને સ્વીકારી છે. જો કોઈ પણ માહિતી ખોટી જણાશે તો મારી અરજી રદ કરવામાં આવશે અને અમદાવાદ મ્યુનિસિપલ કોર્પોરેશન દ્વારા લેવાયેલ કોઈપણ નિર્ણય મને બંધનકર્તા રહેશે.
                                                 </Label>
                                             </div>
                                             <Link href="#" className="text-red-600 font-semibold hover:underline ml-7 text-sm">GMC હોલના અન્ય નિયમો CLICK HERE</Link>
                                         </div>
                                     </FormSection>
                                </CardContent>
                                <CardFooter className="flex flex-wrap justify-center sm:justify-end gap-2 sm:gap-4 p-6 bg-gray-50 border-t">
                                    <Button variant="outline" className="w-full sm:w-auto">Save as Draft</Button>
                                    <Button className="bg-yellow-500 hover:bg-yellow-600 text-white w-full sm:w-auto">Reset</Button>
                                    <Button variant="destructive" className="w-full sm:w-auto">Close</Button>
                                    <Button className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto" onClick={handleDone}>Done</Button>
                                </CardFooter>
                        </Card>
                    </main>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white mt-auto">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center text-xs text-gray-500">
                    <span>@copyright from hallbokingsyatem 2025</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <ChevronUp />
                    </Button>
                </div>
            </footer>
        </div>
    );
}
