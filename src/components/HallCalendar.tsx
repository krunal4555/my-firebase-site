
"use client";

import { bookings as mockBookings, type Hall, type Booking } from '@/lib/halls';
import { Button } from './ui/button';
import { format, getDaysInMonth, startOfMonth, getDay, isBefore, startOfDay, getWeek, addDays, startOfWeek } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface HallCalendarProps {
  hall: Hall;
  currentDate: Date;
  onMonthChange: (direction: 'next' | 'prev') => void;
  onDateClick: (hall: Hall, date: Date) => void;
}

const IndianFlag = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 36 24">
    <rect width="36" height="24" fill="#F93"/>
    <rect width="36" height="16" fill="#FFF"/>
    <rect width="36" height="8" fill="#128807"/>
    <circle r="3.5" cx="18" cy="12" fill="none" stroke="#000080" strokeWidth="1"/>
    <path d="m18 12 0-3.5" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 3.5 0" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 0 3.5" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-3.5 0" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 2.47 2.47" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 2.47-2.47" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-2.47 2.47" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-2.47-2.47" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 3.23 1.34" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 1.34 3.23" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-1.34 3.23" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-3.23 1.34" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-3.23-1.34" stroke="#000080" strokeWidth="1" />
    <path d="m18 12-1.34-3.23" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 1.34-3.23" stroke="#000080" strokeWidth="1" />
    <path d="m18 12 3.23-1.34" stroke="#000080" strokeWidth="1" />
    <circle r="0.7" cx="18" cy="12" fill="#000080" />
  </svg>
);


export default function HallCalendar({ hall, currentDate, onMonthChange, onDateClick }: HallCalendarProps) {
  const monthStart = startOfMonth(currentDate);
  const daysInMonth = getDaysInMonth(currentDate);
  const startDayOfWeek = getDay(monthStart) === 0 ? 6 : getDay(monthStart) - 1; // Monday is 0

  const today = startOfDay(new Date());

  const weekDays = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  
  const getBookingStatus = (day: Date): { className: string; isDisabled: boolean } => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return { className: 'bg-gray-200 text-gray-400 cursor-not-allowed', isDisabled: true };
    
    if (dayBookings.length === 0) return { className: 'bg-green-200 text-green-800 cursor-pointer hover:bg-green-300', isDisabled: false };

    const booking = dayBookings[0];
    if (booking.status === 'Blocked') return { className: 'bg-gray-400 text-white cursor-not-allowed', isDisabled: true };
    if (booking.status === 'Booked') return { className: 'bg-red-600 text-white cursor-not-allowed', isDisabled: true };
    if (booking.status === 'Pending') return { className: 'bg-yellow-500 text-white cursor-pointer hover:bg-yellow-600', isDisabled: false };
    if (booking.status === 'Available') return { className: 'bg-green-200 text-green-800 cursor-pointer hover:bg-green-300', isDisabled: false };

    return { className: 'bg-green-200 text-green-800 cursor-pointer hover:bg-green-300', isDisabled: false };
  };

  const calendarDays = [];
  const firstDate = startOfWeek(monthStart, { weekStartsOn: 1 });

  for (let i = 0; i < 42; i++) {
      const date = addDays(firstDate, i);
      calendarDays.push({ type: 'date', date });
  }


  return (
    <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-3 bg-gray-600 text-white">
            <Button variant="ghost" size="icon" onClick={() => onMonthChange('prev')} className="hover:bg-white/20"><ChevronLeft className="w-6 h-6" /></Button>
            <h3 className="text-xl font-bold font-headline">{format(currentDate, 'MMMM yyyy')}</h3>
            <div className="flex items-center gap-2">
                <IndianFlag />
                <Button variant="ghost" size="icon" onClick={() => onMonthChange('next')} className="hover:bg-white/20"><ChevronRight className="w-6 h-6" /></Button>
            </div>
        </div>
        <div className="grid grid-cols-7 border-t border-r border-gray-300">
            {weekDays.map(day => (
                <div key={day} className="text-center font-semibold text-sm p-2 text-gray-700 bg-gray-200 border-b border-l border-gray-300 capitalize">{day}</div>
            ))}
            {calendarDays.map((item, index) => {
                const day = item.date;
                const { className, isDisabled } = getBookingStatus(day);
                const isCurrentMonth = day.getMonth() === currentDate.getMonth();

                return (
                    <div
                      key={format(day, 'yyyy-MM-dd')}
                      className={cn(
                        'h-20 p-2 text-left border-b border-l border-gray-300 flex flex-col transition-colors duration-150 relative',
                         isCurrentMonth ? className : 'bg-gray-100 cursor-not-allowed text-gray-400',
                         !isDisabled && isCurrentMonth && 'cursor-pointer'
                      )}
                      onClick={() => !isDisabled && isCurrentMonth && onDateClick(hall, day)}
                    >
                      <span className={cn(
                          'font-bold',
                           !isCurrentMonth && 'opacity-50'
                        )}
                      >
                        {format(day, 'd')}
                      </span>
                    </div>
                );
            })}
        </div>
    </div>
  );
};
