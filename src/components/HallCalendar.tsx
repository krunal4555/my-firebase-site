
"use client";

import { bookings as mockBookings, type Hall, type Booking } from '@/lib/halls';
import { Button } from './ui/button';
import { format, getDaysInMonth, startOfMonth, getDay, isBefore, startOfDay, addDays, startOfWeek, endOfMonth, endOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HallCalendarProps {
  hall: Hall;
  currentDate: Date;
  onMonthChange: (direction: 'next' | 'prev') => void;
  onDateClick: (hall: Hall, date: Date) => void;
}

export default function HallCalendar({ hall, currentDate, onMonthChange, onDateClick }: HallCalendarProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const today = startOfDay(new Date());

  const weekDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  
  const getBookingStatus = (day: Date): { className: string; isDisabled: boolean } => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return { className: 'bg-gray-200 text-gray-400 cursor-not-allowed', isDisabled: true };
    
    // Default available
    let status = { className: 'bg-green-500 text-white cursor-pointer hover:bg-green-600', isDisabled: false };

    if (dayBookings.length > 0) {
        const booking = dayBookings[0];
        if (booking.status === 'Blocked') status = { className: 'bg-gray-400 text-white cursor-not-allowed', isDisabled: true };
        else if (booking.status === 'Booked') status = { className: 'bg-red-500 text-white cursor-not-allowed', isDisabled: true };
        else if (booking.status === 'Pending') status = { className: 'bg-yellow-500 text-white cursor-pointer hover:bg-yellow-600', isDisabled: false };
    }
    
    return status;
  };

  const calendarDays = [];
  let day = startDate;

  while (day <= endDate) {
    calendarDays.push(day);
    day = addDays(day, 1);
  }

  return (
    <div className="bg-white rounded-lg">
        <div className="flex items-center justify-between p-3">
            <Button variant="ghost" size="icon" onClick={() => onMonthChange('prev')}><ChevronLeft className="w-6 h-6" /></Button>
            <h3 className="text-lg font-semibold">{format(currentDate, 'MMMM yyyy')}</h3>
            <Button variant="ghost" size="icon" onClick={() => onMonthChange('next')}><ChevronRight className="w-6 h-6" /></Button>
        </div>
        <div className="grid grid-cols-7 gap-1 p-2">
            {weekDays.map(day => (
                <div key={day} className="text-center font-semibold text-sm text-gray-500">{day}</div>
            ))}
            {calendarDays.map((date, index) => {
                const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                const { className, isDisabled } = getBookingStatus(date);

                if (!isCurrentMonth) {
                    return <div key={index} className="p-2 text-center text-gray-400">{format(date, 'd')}</div>
                }

                return (
                    <div
                      key={index}
                      className={cn(
                        'p-2 text-center rounded-md transition-colors duration-150',
                         className,
                         !isDisabled && 'cursor-pointer'
                      )}
                      onClick={() => !isDisabled && onDateClick(hall, date)}
                    >
                      {format(date, 'd')}
                    </div>
                );
            })}
        </div>
    </div>
  );
};
