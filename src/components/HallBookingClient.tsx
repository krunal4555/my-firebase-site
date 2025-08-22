
"use client";

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { halls, hallCategories, type Hall } from '@/lib/halls';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import { addMonths, subMonths, format, set } from 'date-fns';
import { Search, Flag } from 'lucide-react';
import HallCalendar from './HallCalendar';

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 2 }, (_, i) => (currentYear + i).toString());
const months = Array.from({ length: 12 }, (_, i) => ({ value: (i + 1).toString(), label: format(new Date(currentYear, i), 'MMMM') }));

const LegendItem = ({ colorClass, label }: { colorClass: string; label: string }) => (
    <div className="flex items-center gap-2">
        <div className={`w-4 h-4 rounded-sm ${colorClass}`}></div>
        <span className="text-sm text-muted-foreground">{label}</span>
    </div>
);

const IndianFlag = () => (
    <div className="flex items-center gap-1">
        <div className="w-4 h-[5px] bg-[#FF9933]"></div>
        <div className="w-4 h-[5px] bg-white"></div>
        <div className="w-4 h-[5px] bg-[#138808]"></div>
    </div>
)

export default function HallBookingClient() {
  const [showCalendar, setShowCalendar] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<string>(hallCategories[0]);
  const [availableHalls, setAvailableHalls] = useState<Hall[]>([]);
  const [selectedHallId, setSelectedHallId] = useState<string | undefined>(undefined);
  
  const [selectedMonth, setSelectedMonth] = useState<string>((new Date().getMonth() + 1).toString());
  const [selectedYear, setSelectedYear] = useState<string>(currentYear.toString());

  const [currentDate, setCurrentDate] = useState(new Date());
  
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
            <CardContent className="p-2 sm:p-4 space-y-4">
                 <div className="border rounded-lg p-2 flex flex-wrap justify-center items-center gap-x-4 sm:gap-x-6 gap-y-2 relative">
                    <div className="absolute left-2 top-1/2 -translate-y-1/2 hidden sm:block">
                        <Flag className="w-5 h-5 text-orange-500"/>
                    </div>
                    <LegendItem colorClass="bg-green-500" label="Available" />
                    <LegendItem colorClass="bg-yellow-400" label="Pending" />
                    <LegendItem colorClass="bg-red-600" label="Booked" />
                    <LegendItem colorClass="bg-gray-400" label="Blocked" />
                    <LegendItem colorClass="bg-gray-200" label="Past Date" />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:block">
                        <Flag className="w-5 h-5 text-green-700"/>
                    </div>
                 </div>
                 <HallCalendar 
                    hall={selectedHall}
                    currentDate={currentDate}
                    onMonthChange={handleMonthChange}
                    onDateClick={handleBookingClick}
                 />
                 <div className="mt-6 flex justify-center">
                    <Button asChild size="lg">
                        <Link href="/online-booking">Proceed to Online Booking</Link>
                    </Button>
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
