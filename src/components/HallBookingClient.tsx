"use client";

import { useState, useMemo, useEffect } from 'react';
import { halls, hallCategories, bookings as mockBookings, type Hall } from '@/lib/halls';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from './ui/button';
import BookingDialog from './BookingDialog';
import { addMonths, subMonths, format, getDaysInMonth, startOfMonth, getDay, isBefore, startOfDay, isEqual } from 'date-fns';
import { ChevronLeft, ChevronRight, Users, MapPin, Building } from 'lucide-react';
import Image from 'next/image';

export default function HallBookingClient() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedHallId, setSelectedHallId] = useState<string>("All");
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogData, setDialogData] = useState<{ hall: Hall; date: Date } | null>(null);

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem('amc-hall-token'));
  }, []);

  const filteredHalls = useMemo(() => {
    let hallsToShow = halls;
    if (selectedCategory !== "All") {
      hallsToShow = hallsToShow.filter(h => h.category === selectedCategory);
    }
    if (selectedHallId !== "All") {
      hallsToShow = hallsToShow.filter(h => h.id === selectedHallId);
    }
    return hallsToShow;
  }, [selectedCategory, selectedHallId]);

  const handleMonthChange = (direction: 'next' | 'prev') => {
    setCurrentDate(prevDate => direction === 'next' ? addMonths(prevDate, 1) : subMonths(prevDate, 1));
  };

  const handleBookingClick = (hall: Hall, date: Date) => {
    if (!isLoggedIn) {
      alert("Please login to book a hall.");
      return;
    }
    setDialogData({ hall, date });
    setIsDialogOpen(true);
  };
  
  const Calendar = ({ hall }: { hall: Hall }) => {
    const daysInMonth = getDaysInMonth(currentDate);
    const monthStart = startOfMonth(currentDate);
    const startDayOfWeek = getDay(monthStart); // 0 for Sunday, 1 for Monday, etc.

    const today = startOfDay(new Date());

    const days = Array.from({ length: daysInMonth }, (_, i) => new Date(currentDate.getFullYear(), currentDate.getMonth(), i + 1));
    const emptyDays = Array.from({ length: startDayOfWeek });
    const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    return (
      <div className="p-4 bg-background rounded-lg shadow-inner">
        <div className="grid grid-cols-7 gap-2 text-center text-sm font-semibold text-muted-foreground">
          {weekDays.map(day => <div key={day}>{day}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-2 mt-2">
          {emptyDays.map((_, i) => <div key={`empty-${i}`} />)}
          {days.map(day => {
            const dayString = format(day, 'yyyy-MM-dd');
            const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
            const isFullyBooked = dayBookings.some(b => b.shift === 'Full Day') || dayBookings.length >= 2;
            const isPast = isBefore(day, today);
            
            return (
              <Button
                key={dayString}
                variant="outline"
                className={`h-16 w-full flex flex-col justify-start items-start p-2 relative transition-transform duration-200 hover:scale-105 ${isPast ? 'bg-muted/50 text-muted-foreground' : ''} ${isFullyBooked ? 'bg-destructive/20 text-destructive-foreground' : 'hover:bg-primary/10'}`}
                onClick={() => !isPast && !isFullyBooked && handleBookingClick(hall, day)}
                disabled={isPast || isFullyBooked}
              >
                <span className={`font-bold ${isEqual(day, today) ? 'text-primary' : ''}`}>{format(day, 'd')}</span>
                 <div className="absolute bottom-1 right-1 flex gap-1">
                    {isFullyBooked ? <span className="text-xs font-bold text-destructive">Booked</span> :
                      dayBookings.map(b => (
                        <div key={b.shift} className={`w-2 h-2 rounded-full ${b.shift === 'Morning' ? 'bg-yellow-400' : 'bg-blue-400'}`} title={b.shift}></div>
                    ))}
                 </div>
              </Button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Find & Book Your Hall</CardTitle>
        </CardHeader>
        <CardContent className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium">Category</label>
            <Select value={selectedCategory} onValueChange={val => { setSelectedCategory(val); setSelectedHallId("All"); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Categories</SelectItem>
                {hallCategories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium">Hall</label>
            <Select value={selectedHallId} onValueChange={setSelectedHallId} disabled={selectedCategory === 'All'}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Halls</SelectItem>
                {halls.filter(h => selectedCategory === 'All' || h.category === selectedCategory).map(h => <SelectItem key={h.id} value={h.id}>{h.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end gap-2">
            <Button variant="outline" onClick={() => handleMonthChange('prev')}><ChevronLeft /></Button>
            <span className="text-center font-semibold text-lg flex-grow">{format(currentDate, 'MMMM yyyy')}</span>
            <Button variant="outline" onClick={() => handleMonthChange('next')}><ChevronRight /></Button>
          </div>
        </CardContent>
      </Card>

      {filteredHalls.length > 0 ? (
        <div className="space-y-6">
          {filteredHalls.map(hall => (
            <Card key={hall.id} className="overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-full">
                   <Image src={hall.image} alt={hall.name} fill style={{ objectFit: 'cover' }} data-ai-hint={hall['data-ai-hint']} />
                </div>
                <div className="flex flex-col">
                  <div className="p-6">
                    <h3 className="font-headline text-2xl text-primary">{hall.name}</h3>
                    <div className="flex items-center gap-4 text-muted-foreground mt-2 text-sm">
                      <span className="flex items-center gap-1"><Building /> {hall.category}</span>
                      <span className="flex items-center gap-1"><MapPin /> {hall.location}</span>
                      <span className="flex items-center gap-1"><Users /> {hall.capacity} Capacity</span>
                    </div>
                  </div>
                  <Calendar hall={hall} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-10 text-center text-muted-foreground">
            No halls match your criteria.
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
