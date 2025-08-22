
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronUp, UserCircle, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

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

export default function DashboardPage() {
    const [activeLink, setActiveLink] = useState('/dashboard');
    const [applicantName, setApplicantName] = useState('');
    const [hasBooking, setHasBooking] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const name = localStorage.getItem('applicantName');
        if (name) {
            setApplicantName(name);
            setHasBooking(true); // Simulate finding a booking
        }
        const currentPath = window.location.pathname;
        setActiveLink(currentPath);
    }, []);

    const handleLogout = () => {
        // Clear session/local storage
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
                        <h1 className="text-xl font-bold mb-2 sm:mb-0">Hall Booking System</h1>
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
                    <main className="w-full md:w-3/4">
                        <Card>
                            <CardHeader>
                                <CardTitle>Booking Details</CardTitle>
                                <CardDescription>Your recent booking applications.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {hasBooking ? (
                                     <div className="w-full overflow-x-auto">
                                        <Table>
                                            <TableHeader>
                                                <TableRow>
                                                    <TableHead>Application No</TableHead>
                                                    <TableHead>Hall Name</TableHead>
                                                    <TableHead>Booking Date</TableHead>
                                                    <TableHead>Shift</TableHead>
                                                    <TableHead>Status</TableHead>
                                                </TableRow>
                                            </TableHeader>
                                            <TableBody>
                                                <TableRow>
                                                    <TableCell>GMC001234</TableCell>
                                                    <TableCell>Dr. Shyama Prasad Mukherjee Auditorium</TableCell>
                                                    <TableCell>31/Aug/2025</TableCell>
                                                    <TableCell>Shift-1 (8AM-12PM)</TableCell>
                                                    <TableCell><Badge>In Draw</Badge></TableCell>
                                                </TableRow>
                                            </TableBody>
                                        </Table>
                                     </div>
                                ) : (
                                    <div className="min-h-[40vh] flex items-center justify-center">
                                        <div className="text-center text-gray-500 border border-gray-400 inline-block px-4 py-1">
                                            No Booking Details Available
                                        </div>
                                    </div>
                                )}
                            </CardContent>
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
