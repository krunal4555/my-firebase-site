
"use client";

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { halls, hallCategories, type Hall } from '@/lib/halls';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import BookingDialog from './BookingDialog';
import { addMonths, subMonths, format, set } from 'date-fns';
import { Search } from 'lucide-react';
import HallCalendar from './HallCalendar';

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => (currentYear + i).toString());
const months = Array.from({ length: 12 }, (_, i) => ({ value: (i + 1).toString(), label: format(new Date(currentYear, i), 'MMMM') }));


export default function HallBookingClient() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<string>(hallCategories[0]);
  const [availableHalls, setAvailableHalls] = useState<Hall[]>([]);
  const [selectedHallId, setSelectedHallId] = useState<string | undefined>(undefined);
  
  const [selectedMonth, setSelectedMonth] = useState<string>((new Date().getMonth() + 1).toString());
  const [selectedYear, setSelectedYear] = useState<string>(currentYear.toString());

  const [currentDate, setCurrentDate] = useState(new Date());
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogData, setDialogData] = useState<{ hall: Hall; date: Date } | null>(null);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('amc-hall-token'));
  }, []);

  useEffect(() => {
    const hallsInCat = halls.filter(h => h.category === selectedCategory);
    setAvailableHalls(hallsInCat);
    if (hallsInCat.length > 0) {
      setSelectedHallId(hallsInCat[0].id);
    } else {
      setSelectedHallId(undefined);
    }
  }, [selectedCategory]);

  const handleSearch = () => {
    if (selectedHallId && selectedMonth && selectedYear) {
      setCurrentDate(set(new Date(), { year: parseInt(selectedYear), month: parseInt(selectedMonth) - 1, date: 1 }));
      setShowCalendar(true);
    } else {
      alert("Please select category, hall, month, and year.");
    }
  };
  
  const selectedHall = useMemo(() => {
    return halls.find(h => h.id === selectedHallId);
  }, [selectedHallId]);

  const handleMonthChange = (direction: 'next' | 'prev') => {
    setCurrentDate(prevDate => {
      const newDate = direction === 'next' ? addMonths(prevDate, 1) : subMonths(prevDate, 1);
      setSelectedYear(newDate.getFullYear().toString());
      setSelectedMonth((newDate.getMonth() + 1).toString());
      return newDate;
    });
  };

  const handleBookingClick = (hall: Hall, date: Date) => {
    // This can be used for quick booking if needed, or removed.
    // For now, main booking is through the new page.
    console.log("Date clicked:", hall, date);
  };
  

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">Hall Availability Details</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div className="space-y-1">
            <label className="text-sm font-medium">Hall Category</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {hallCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Hall Name</label>
            <Select value={selectedHallId} onValueChange={setSelectedHallId} disabled={!availableHalls.length}>
              <SelectTrigger><SelectValue placeholder="Select a hall" /></SelectTrigger>
              <SelectContent>
                {availableHalls.map(h => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Month</label>
            <Select value={selectedMonth} onValueChange={setSelectedMonth}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium">Year</label>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {years.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleSearch} className="w-full">
            <Search />
            Search
          </Button>
        </CardContent>
      </Card>

      {showCalendar && selectedHall && (
        <Card>
            <CardContent className="p-4">
                 <HallCalendar 
                    hall={selectedHall}
                    currentDate={currentDate}
                    onMonthChange={handleMonthChange}
                    onDateClick={handleBookingClick}
                 />
                 <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-yellow-400 border"></div>
                        <span>Booked (One Shift)</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-green-400 border"></div>
                        <span>Booked (Two Shifts)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-red-500 border"></div>
                        <span>Booked (Full Day)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gray-500 border"></div>
                        <span>Hall Blocked</span>
                    </div>
                     <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-gray-200 border"></div>
                        <span>Past Date</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-white border"></div>
                        <span>Available</span>
                    </div>
                </div>
                 <div className="mt-6 flex justify-center">
                    <Button asChild>
                        <Link href="/online-booking">Online Booking</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      )}

      {dialogData && (
        <BookingDialog
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          hall={dialogData.hall}
          date={dialogData.date}
        />
      )}
    </div>
  );
}
