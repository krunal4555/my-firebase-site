
"use client";

import { bookings as mockBookings, type Hall, type Booking } from '@/lib/halls';
import { Button } from './ui/button';
import { addMonths, subMonths, format, getDaysInMonth, startOfMonth, getDay, isBefore, startOfDay, isEqual } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HallCalendarProps {
  hall: Hall;
  currentDate: Date;
  onMonthChange: (direction: 'next' | 'prev') => void;
  onDateClick: (hall: Hall, date: Date) => void;
}

export default function HallCalendar({ hall, currentDate, onMonthChange, onDateClick }: HallCalendarProps) {
  const daysInMonth = getDaysInMonth(currentDate);
  const monthStart = startOfMonth(currentDate);
  const startDayOfWeek = getDay(monthStart); // 0 for Sunday, 1 for Monday, etc.

  const today = startOfDay(new Date());

  const days = Array.from({ length: daysInMonth }, (_, i) => new Date(currentDate.getFullYear(), currentDate.getMonth(), i + 1));
  const emptyDays = Array.from({ length: startDayOfWeek });
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getBookingStatus = (day: Date): { status: string; isDisabled: boolean; className?: string } => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return { status: 'Past', isDisabled: true, className: 'text-gray-400 bg-gray-100 cursor-not-allowed' };
    
    if (dayBookings.length === 0) return { status: 'Available', isDisabled: false };

    const booking = dayBookings[0];
    if (booking.status === 'Blocked') return { status: 'Blocked', isDisabled: true, className: 'text-white bg-zinc-700 cursor-not-allowed' };
    if (booking.shifts.includes('Full Day') || booking.shifts.length >= 3) return { status: 'Booked (Full Day)', isDisabled: true, className: 'text-white bg-red-500 cursor-not-allowed' };
    if (booking.shifts.length === 2) return { status: 'Booked (2 shifts)', isDisabled: false, className: 'bg-green-100' };
    if (booking.shifts.length === 1) return { status: 'Booked (1 shift)', isDisabled: false, className: 'bg-yellow-100' };

    return { status: 'Available', isDisabled: false };
  };

  return (
    <div className="border rounded-lg bg-white shadow-sm">
      <div className="flex items-center justify-between p-3 border-b">
        <Button variant="outline" size="icon" onClick={() => onMonthChange('prev')}><ChevronLeft className="w-4 h-4" /></Button>
        <h3 className="text-xl font-bold font-headline">{format(currentDate, 'MMMM yyyy')}</h3>
        <Button variant="outline" size="icon" onClick={() => onMonthChange('next')}><ChevronRight className="w-4 h-4" /></Button>
      </div>
      <div className="grid grid-cols-7 border-b">
        {weekDays.map(day => <div key={day} className="text-center font-semibold text-sm p-3 text-muted-foreground bg-gray-50/50">{day}</div>)}
      </div>
      <div className="grid grid-cols-7 grid-rows-6">
        {emptyDays.map((_, i) => <div key={`empty-${i}`} className="border-r border-b" />)}
        {days.map((day) => {
          const { status, isDisabled, className } = getBookingStatus(day);
          const isToday = isEqual(day, today);
          
          return (
            <div
              key={format(day, 'yyyy-MM-dd')}
              className={cn(
                'h-32 p-2 text-left border-b border-r flex flex-col transition-colors duration-150',
                !isDisabled && 'cursor-pointer hover:bg-primary/5',
                className
              )}
              onClick={() => !isDisabled && onDateClick(hall, day)}
            >
              <span className={cn(
                  'font-bold text-lg',
                   isToday ? 'text-primary' : 'text-gray-800',
                   status === 'Past' && 'text-gray-400'
                )}
              >
                {format(day, 'd')}
              </span>
              <div className="mt-auto text-xs space-y-1">
                {status === 'Available' && !isDisabled && (
                    <div className="text-right">
                        <p className="font-bold text-green-600">Available</p>
                        <p className="font-semibold text-gray-700">₹{hall.price.toLocaleString()}</p>
                    </div>
                )}
                {status.startsWith('Booked') && (
                  <div className="flex items-center gap-2">
                    <span className={cn('w-2 h-2 rounded-full', 
                        status.includes('1 shift') && 'bg-yellow-400',
                        status.includes('2 shifts') && 'bg-green-400',
                        status.includes('Full Day') && 'bg-red-500'
                    )}></span>
                    <span className="font-medium">{status.replace('Booked ', '')}</span>
                  </div>
                )}
                {status === 'Blocked' && (
                     <div className="flex items-center gap-2">
                        <span className='w-2 h-2 rounded-full bg-zinc-400'></span>
                        <span className="font-medium text-white">Blocked</span>
                    </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
