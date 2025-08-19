
"use client";

import { bookings as mockBookings, type Hall, type Booking } from '@/lib/halls';
import { Button } from './ui/button';
import { addMonths, subMonths, format, getDaysInMonth, startOfMonth, getDay, isBefore, startOfDay, isEqual } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

  const getBookingStatus = (day: Date) => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return { color: 'bg-gray-200 text-gray-400 cursor-not-allowed', status: 'Past' };
    
    if (dayBookings.length === 0) return { color: 'bg-white hover:bg-primary/10', status: 'Available' };

    const booking = dayBookings[0];
    if (booking.status === 'Blocked') return { color: 'bg-zinc-500 text-white cursor-not-allowed', status: 'Blocked'};
    if (booking.shifts.includes('Full Day') || booking.shifts.length >= 3) return { color: 'bg-red-500 text-white cursor-not-allowed', status: 'Booked'};
    if (booking.shifts.length === 2) return { color: 'bg-orange-400 text-white', status: 'Booked (2 shifts)'};
    if (booking.shifts.length === 1) return { color: 'bg-yellow-400 text-gray-800', status: 'Booked (1 shift)'};

    return { color: 'bg-white hover:bg-primary/10', status: 'Available' };
  };

  const isDayDisabled = (day: Date) => {
     const dayString = format(day, 'yyyy-MM-dd');
     const dayBooking = mockBookings.find(b => b.hallId === hall.id && b.date === dayString);
     const isPast = isBefore(day, today);
     const isBlocked = dayBooking?.status === 'Blocked';
     const isFullDay = dayBooking?.shifts.includes('Full Day') || (dayBooking?.shifts.length ?? 0) >= 3;

     return isPast || isBlocked || isFullDay;
  }

  return (
    <div className="border rounded-lg">
      <div className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-800 rounded-t-lg">
        <Button variant="outline" size="icon" onClick={() => onMonthChange('prev')}><ChevronLeft className="w-4 h-4" /></Button>
        <h3 className="text-lg font-semibold">{format(currentDate, 'MMMM yyyy')}</h3>
        <Button variant="outline" size="icon" onClick={() => onMonthChange('next')}><ChevronRight className="w-4 h-4" /></Button>
      </div>
      <div className="grid grid-cols-7 border-t">
        {weekDays.map(day => <div key={day} className="text-center font-semibold text-sm p-2 border-b border-r last:border-r-0 bg-gray-50 dark:bg-gray-700">{day}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {emptyDays.map((_, i) => <div key={`empty-${i}`} className="border-b border-r" />)}
        {days.map((day, index) => {
          const isDisabled = isDayDisabled(day);
          const { color, status } = getBookingStatus(day);
          return (
            <div
              key={format(day, 'yyyy-MM-dd')}
              className={`h-28 p-1.5 text-left border-b border-r flex flex-col ${color} ${!isDisabled ? 'cursor-pointer' : ''}`}
              onClick={() => !isDisabled && onDateClick(hall, day)}
            >
              <span className={`font-bold ${isEqual(day, today) ? 'text-primary' : ''}`}>{format(day, 'd')}</span>
              {status === 'Available' && !isDisabled && (
                <div className="text-xs mt-auto">
                    <p>Available</p>
                    <p className="font-semibold">₹{hall.price.toLocaleString()}</p>
                </div>
              )}
               {status !== 'Available' && status !== 'Past' && (
                <div className="text-xs mt-auto">
                    <p>{status}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
