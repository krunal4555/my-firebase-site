
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronUp, UserCircle, LogOut, CalendarIcon, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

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
        <CardHeader className="bg-gray-100 p-3">
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
            {children}
        </CardContent>
    </Card>
);

const FormField = ({ label, children, required = false }: { label: string; children: React.ReactNode; required?: boolean }) => (
    <div className="flex flex-col space-y-1">
        <Label className="text-xs font-semibold text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
        </Label>
        {children}
    </div>
);


export default function ChargeBackTrackingPage() {
    const [activeLink, setActiveLink] = useState('/charge-back-tracking');
    const [applicantName, setApplicantName] = useState('');
    const [dateFrom, setDateFrom] = useState<Date>();
    const [dateTo, setDateTo] = useState<Date>();
    const router = useRouter();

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
            <div className="flex-grow container mx-auto px-4 py-4">
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar */}
                    <aside className="w-full md:w-1/4">
                        <Card>
                            <CardHeader className="p-2 bg-gray-200">
                                <h2 className="font-bold text-center">Hall</h2>
                            </CardHeader>
                            <CardContent className="p-0">
                                <nav>
                                    <ul className="space-y-1">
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
                    <main className="w-full md:w-3/4 space-y-6">
                        <FormSection title="Form Details">
                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
                                <FormField label="Date From" required>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !dateFrom && "text-muted-foreground"
                                            )}
                                            >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {dateFrom ? format(dateFrom, "dd-MM-yyyy") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                            mode="single"
                                            selected={dateFrom}
                                            onSelect={setDateFrom}
                                            initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </FormField>
                                 <FormField label="Date To" required>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !dateTo && "text-muted-foreground"
                                            )}
                                            >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {dateTo ? format(dateTo, "dd-MM-yyyy") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                            mode="single"
                                            selected={dateTo}
                                            onSelect={setDateTo}
                                            initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </FormField>
                                 <FormField label="Mobile No">
                                    <Input defaultValue="7778984561" />
                                 </FormField>
                                 <FormField label="Email Id">
                                    <Input />
                                 </FormField>
                                 <FormField label="Track Id">
                                     <Input />
                                 </FormField>
                                  <FormField label="Transaction Status">
                                    <Select>
                                        <SelectTrigger><SelectValue placeholder="--SELECT--" /></SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="success">Success</SelectItem>
                                            <SelectItem value="pending">Pending</SelectItem>
                                            <SelectItem value="failed">Failed</SelectItem>
                                        </SelectContent>
                                    </Select>
                                 </FormField>
                                 <FormField label="Amount">
                                     <Input />
                                 </FormField>
                                <FormField label="Id/Number">
                                     <Input />
                                 </FormField>
                                 <div className="flex flex-col sm:flex-row items-end space-y-2 sm:space-y-0 sm:space-x-2 col-span-full lg:col-span-2">
                                     <Button className="w-full lg:w-auto">
                                        <Search className="mr-2 h-4 w-4" />
                                        Search
                                     </Button>
                                     <Button variant="outline" className="w-full lg:w-auto bg-yellow-500 text-white hover:bg-yellow-600">Reset</Button>
                                 </div>
                           </div>
                        </FormSection>
                         <FormSection title="Form Details">
                            <div className="min-h-[30vh] flex items-center justify-center">
                                <p className="text-gray-500">No details found.</p>
                            </div>
                        </FormSection>
                    </main>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white mt-auto">
                <div className="container mx-auto px-4 py-3 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 gap-2">
                    <span>@copyright from hallbokingsyatem 2025</span>
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <ChevronUp />
                    </Button>
                </div>
            </footer>
        </div>
    );
}
