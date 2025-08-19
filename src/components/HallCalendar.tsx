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

  const getBookingStatusColor = (day: Date) => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return 'bg-gray-200 text-gray-400 cursor-not-allowed';
    
    if (dayBookings.length === 0) return 'bg-white hover:bg-primary/10';

    const booking = dayBookings[0];
    if (booking.status === 'Blocked') return 'bg-gray-500 text-white cursor-not-allowed';
    if (booking.shifts.includes('Full Day')) return 'bg-red-500 text-white cursor-not-allowed';
    if (booking.shifts.length >= 2) return 'bg-green-400 text-white';
    if (booking.shifts.length === 1) return 'bg-yellow-400 text-gray-800';

    return 'bg-white hover:bg-primary/10';
  };

  const isDayDisabled = (day: Date) => {
     const dayString = format(day, 'yyyy-MM-dd');
     const dayBooking = mockBookings.find(b => b.hallId === hall.id && b.date === dayString);
     const isPast = isBefore(day, today);
     const isBlocked = dayBooking?.status === 'Blocked';
     const isFullDay = dayBooking?.shifts.includes('Full Day');

     return isPast || isBlocked || isFullDay;
  }

  return (
    <div className="border rounded-lg">
      <div className="flex items-center justify-between p-2 bg-gray-100 rounded-t-lg">
        <Button variant="outline" size="icon" onClick={() => onMonthChange('prev')}><ChevronLeft className="w-4 h-4" /></Button>
        <h3 className="text-lg font-semibold">{format(currentDate, 'MMMM yyyy')}</h3>
        <Button variant="outline" size="icon" onClick={() => onMonthChange('next')}><ChevronRight className="w-4 h-4" /></Button>
      </div>
      <div className="grid grid-cols-7 border-t">
        {weekDays.map(day => <div key={day} className="text-center font-semibold text-sm p-2 border-b border-r last:border-r-0 bg-gray-50">{day}</div>)}
      </div>
      <div className="grid grid-cols-7">
        {emptyDays.map((_, i) => <div key={`empty-${i}`} className="border-b border-r" />)}
        {days.map((day, index) => {
          const isDisabled = isDayDisabled(day);
          return (
            <div
              key={format(day, 'yyyy-MM-dd')}
              className={`h-20 p-1 text-left border-b border-r ${getBookingStatusColor(day)} ${!isDisabled ? 'cursor-pointer' : ''}`}
              onClick={() => !isDisabled && onDateClick(hall, day)}
            >
              <span className={`font-bold ${isEqual(day, today) ? 'text-primary' : ''}`}>{format(day, 'd')}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
