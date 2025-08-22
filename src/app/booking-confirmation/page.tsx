
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronUp, UserCircle, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';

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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4 items-center">
        <Label className="font-medium md:text-right">
            {label} {required && <span className="text-red-500">*</span>}
        </Label>
        <div className="md:col-span-2">
            {children}
        </div>
    </div>
);


export default function BookingConfirmationPage() {
    const [activeLink, setActiveLink] = useState('/hall-booking');
    const [applicantName, setApplicantName] = useState('');
    const router = useRouter();

    useEffect(() => {
        const name = localStorage.getItem('applicantName');
        if (name) {
            setApplicantName(name);
        } else {
             setApplicantName("Yashpalsinh"); // fallback for display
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

     const handleConfirm = () => {
        router.push('/payment');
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
                                <span>{applicantName}</span>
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
                                        <SidebarLink href="/hall-booking" isActive={activeLink === '/hall-booking'} onClick={() => router.push('/hall-booking')}>• Hall Booking</SidebarLink>
                                        <SidebarLink href="/charge-back-tracking" isActive={activeLink === '/charge-back-tracking'} onClick={handleNavigation}>• Charge Back Tracking</SidebarLink>
                                    </ul>
                                 </nav>
                            </CardContent>
                        </Card>
                    </aside>

                    {/* Content Area */}
                    <main className="w-full md:w-3/4 space-y-8">
                        <Card>
                             <CardContent className="p-6 space-y-6">
                                <FormField label="Name" required>
                                    <Input defaultValue="trtrete" />
                                </FormField>
                                <FormField label="Id Proof - Aadhar Card No./Pan Card No./Election Card No." required>
                                    <Input defaultValue="retreter" />
                                </FormField>
                                 <FormField label="Upload ID Proof Document">
                                    <Input type="file" />
                                 </FormField>
                                 <FormField label="Scan Copy of Declaration">
                                    <Input type="file" />
                                 </FormField>
                             </CardContent>
                        </Card>
                        
                        <Card>
                            <CardHeader className="bg-secondary p-4">
                                <CardTitle className="text-lg font-semibold text-secondary-foreground">Declaration / બાંહેધરી પત્રક</CardTitle>
                            </CardHeader>
                            <CardContent className="p-6">
                                 <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-3">
                                     <div className="flex items-start space-x-3">
                                         <Checkbox id="declaration-check" className="mt-1" defaultChecked/>
                                         <Label htmlFor="declaration-check" className="text-sm text-gray-700 font-normal leading-relaxed">
                                            હું, નીચે સહી કરનાર, મારા સંબંધીતના ઉપરોક્ત હેતુથી માટે જરૂરીયાત હોઇ, નીચે મુજબનું હોલ બુકીંગ કરાવી રહ્યો/રહી છું. તેમજ આથી બાંહેધરી પૂર્વક જણાવું છું કે, ઉપરોક્ત વર/વધુ/ શુભ પ્રસંગ માટે કોઈ પણ અરજદાર દ્વારા હોલ બુકીંગ ડ્રોમાં એક કરતાં વધુ અરજી કરે, તે અન્ય અરજદારો સાથે અન્યાય છે, તેમજ કાયદાથી વિપરીત છે. તે બાબત હું જાણું છું, તેમજ આ રીતની કોઇ પ્રવૃત્તિ સાથે હું સંકળાયેલ નથી. આથી અમો નીચે સહિ કરનાર, આથી સંમતિપૂર્વક બાંહેધરી આપીએ છીએ કે, અમારા ઉપરોક્ત પ્રસંગ અનુસંધાને વપરાશ માટે આ સિવાયની કોઈ અરજી અન્યો દ્વારા કરવામાં આવેલ નથી, અને જો ભવિષ્યમાં આવી અરજી / હોલ બુકીંગ ડુપ્લીકેશન ધ્યાને આવશે, તો સદરહુ પ્રસંગ માટે કરવામાં અરજી રદ્દ થવાને પાત્ર રહેશે, તેમજ આવા કિસ્સામાં અમો દ્વારા હોલ બુકીંગ બાબતે ભરવામાં આવેલ ડીપોઝીટ જપ્ત થવાને પાત્ર રહેશે, અને તે બાદ સદર બાબતે કોઇપણ પ્રકારની રજૂઆત કરવા અમોને હક જે અમોને માન્ય છે.
                                         </Label>
                                     </div>
                                     <Link href="#" className="text-red-600 font-semibold hover:underline ml-7 text-sm">GMC હોલના અન્ય નિયમો CLICK HERE</Link>
                                 </div>
                            </CardContent>
                            <CardFooter className="flex flex-col sm:flex-row justify-center items-center gap-2 p-6 bg-gray-50 border-t">
                                <Button onClick={handleConfirm} className="w-full sm:w-auto bg-green-600 hover:bg-green-700 text-white">Confirm Booking</Button>
                                <Button variant="outline" className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white">Reset</Button>
                                <Button variant="destructive" className="w-full sm:w-auto" onClick={() => router.push('/hall-booking')}>Close</Button>
                            </CardFooter>
                        </Card>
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
