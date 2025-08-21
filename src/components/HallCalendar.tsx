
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

  const weekDays = ["week", "mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  
  const getBookingStatus = (day: Date): { className: string; isDisabled: boolean } => {
    const dayString = format(day, 'yyyy-MM-dd');
    const dayBookings = mockBookings.filter(b => b.hallId === hall.id && b.date === dayString);
    const isPast = isBefore(day, today);

    if (isPast) return { className: 'bg-gray-100 text-gray-400', isDisabled: true };
    
    if (dayBookings.length === 0) return { className: 'bg-green-200 cursor-pointer hover:bg-green-300', isDisabled: false };

    const booking = dayBookings[0];
    if (booking.status === 'Blocked') return { className: 'bg-red-400 text-white cursor-not-allowed', isDisabled: true };
    if (booking.shifts.includes('Full Day') || booking.shifts.length >= 3) return { className: 'bg-red-400 text-white cursor-not-allowed', isDisabled: true };
    if (booking.shifts.length >= 1) return { className: 'bg-yellow-300 cursor-pointer hover:bg-yellow-400', isDisabled: false };

    return { className: 'bg-green-200 cursor-pointer hover:bg-green-300', isDisabled: false };
  };

  const calendarDays = [];
  const firstDate = startOfWeek(monthStart, { weekStartsOn: 1 });

  for (let i = 0; i < 42; i++) {
      const date = addDays(firstDate, i);
      if (i % 7 === 0) {
          calendarDays.push({ type: 'week', week: getWeek(date, { weekStartsOn: 1 }) });
      }
      calendarDays.push({ type: 'date', date });
  }


  return (
    <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-3 bg-[#4A6D7C] text-white">
            <Button variant="ghost" size="icon" onClick={() => onMonthChange('prev')} className="hover:bg-white/20"><ChevronLeft className="w-6 h-6" /></Button>
            <h3 className="text-xl font-bold font-headline">{format(currentDate, 'MMMM yyyy')}</h3>
            <div className="flex items-center gap-2">
                <IndianFlag />
                <Button variant="ghost" size="icon" onClick={() => onMonthChange('next')} className="hover:bg-white/20"><ChevronRight className="w-6 h-6" /></Button>
            </div>
        </div>
        <div className="grid grid-cols-8">
            {weekDays.map(day => (
                <div key={day} className="text-center font-semibold text-sm p-2 text-muted-foreground bg-gray-50 border-b border-r capitalize">{day}</div>
            ))}
            {calendarDays.map((item, index) => {
                if (item.type === 'week') {
                    return (
                        <div key={`week-${item.week}-${index}`} className="flex items-center justify-center border-r border-b text-sm font-medium text-gray-600 bg-gray-50">
                            {item.week}
                        </div>
                    )
                }

                const day = item.date;
                const { className, isDisabled } = getBookingStatus(day);
                const isCurrentMonth = day.getMonth() === currentDate.getMonth();

                return (
                    <div
                      key={format(day, 'yyyy-MM-dd')}
                      className={cn(
                        'h-20 p-1 text-right border-b border-r flex flex-col transition-colors duration-150',
                         isCurrentMonth ? className : 'bg-gray-50 cursor-not-allowed text-gray-400',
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
