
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

  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  
  const getBookingStatus = (day: Date): { className: string; isDisabled: boolean } => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBooking = mockBookings.find(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return { className: 'bg-gray-100 text-gray-400', isDisabled: true };
    if (!dayBooking) return { className: 'bg-green-100 text-green-800 border border-green-200', isDisabled: false };
    
    switch (dayBooking.status) {
        case 'Booked':
            return { className: 'bg-red-500 text-white font-bold', isDisabled: true };
        case 'Pending':
            return { className: 'bg-yellow-400 text-yellow-900 font-bold', isDisabled: false };
        case 'Blocked':
            return { className: 'bg-gray-400 text-white line-through', isDisabled: true };
        default:
            return { className: 'bg-green-100 text-green-800', isDisabled: false };
    }
  };

  const calendarDays = [];
  let day = startDate;

  while (day <= endDate) {
    calendarDays.push(day);
    day = addDays(day, 1);
  }

  return (
    <div className="bg-white rounded-lg border">
        <div className="flex items-center justify-between p-3 bg-gray-50 border-b">
            <Button variant="outline" size="icon" onClick={() => onMonthChange('prev')}><ChevronLeft className="w-6 h-6" /></Button>
            <h3 className="text-xl font-bold text-gray-800 tracking-wide">{format(currentDate, 'MMMM yyyy')}</h3>
            <Button variant="outline" size="icon" onClick={() => onMonthChange('next')}><ChevronRight className="w-6 h-6" /></Button>
        </div>
        <div className="grid grid-cols-7 gap-1 p-2">
            {weekDays.map(day => (
                <div key={day} className="text-center font-semibold text-sm text-gray-500 py-2">{day}</div>
            ))}
            {calendarDays.map((date, index) => {
                const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                const { className, isDisabled } = getBookingStatus(date);

                if (!isCurrentMonth) {
                    return <div key={index} className="p-1 text-center text-gray-300 h-16 border border-transparent"></div>
                }

                return (
                    <div
                      key={index}
                      className={cn(
                        'flex items-center justify-center h-16 text-center rounded-lg transition-all duration-200 ease-in-out transform',
                         className,
                         !isDisabled && 'cursor-pointer hover:scale-105 hover:shadow-lg',
                         'text-lg'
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
