
export type Hall = {
  id: string;
  name: string;
  category: string;
  capacity: number;
  location: string;
  image: string;
  'data-ai-hint': string;
  price: number;
};

export type Shift = 'Morning' | 'Afternoon' | 'Evening';
export type BookingStatus = 'Booked' | 'Blocked' | 'Available' | 'Pending';

export type Booking = {
  hallId: string;
  date: string; // YYYY-MM-DD
  shifts: Shift[];
  status: BookingStatus;
};

export const hallCategories: string[] = ['Town Hall', 'Party Plot', 'Auditorium'];

export const halls: Hall[] = [
  { id: 'th-gandhinagar', name: 'Town Hall, Gandhinagar', category: 'Town Hall', capacity: 600, location: 'Sector 17', image: 'https://placehold.co/600x400', 'data-ai-hint': 'government building', price: 20000 },
  { id: 'pp-sargasan', name: 'GUDA Party Plot, Sargasan', category: 'Party Plot', capacity: 1500, location: 'Sargasan', image: 'https://placehold.co/600x400', 'data-ai-hint': 'outdoor event wedding', price: 50000 },
  { id: 'au-ambedkar', name: 'Dr. Babasaheb Ambedkar Hall', category: 'Auditorium', capacity: 500, location: 'Sector 12', image: 'https://placehold.co/600x400', 'data-ai-hint': 'lecture hall seats', price: 18000 },
  { id: 'au-gmc', name: 'Gandhinagar Muncipal corporation hall', category: 'Auditorium', capacity: 750, location: 'Gandhinagar', image: 'https://placehold.co/600x400', 'data-ai-hint': 'modern auditorium', price: 25000 },
  { id: 'pp-rangmanch-22', name: 'Rangmanch, Sector 22', category: 'Party Plot', capacity: 800, location: 'Sector 22', image: 'https://placehold.co/600x400', 'data-ai-hint': 'garden event', price: 35000 },
  { id: 'pp-rangmanch-28', name: 'Rangmanch, Sector 28', category: 'Party Plot', capacity: 1000, location: 'Sector 28', image: 'https://placehold.co/600x400', 'data-ai-hint': 'open-air gathering', price: 40000 },
  { id: 'pp-rangmanch-11', name: 'Rangmanch, Sector 11', category: 'Party Plot', capacity: 700, location: 'Sector 11', image: 'https://placehold.co/600x400', 'data-ai-hint': 'community function', price: 30000 },
];

// Mock bookings for the current month
const today = new Date();
const year = today.getFullYear();
const month = today.getMonth(); // 0-indexed
const nextMonth = (month + 1) % 12;
const yearOfNextMonth = month === 11 ? year + 1 : year;


function formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
}

export const bookings: Booking[] = [
  // Town Hall, Gandhinagar (th-gandhinagar)
  { hallId: 'th-gandhinagar', date: formatDate(new Date(year, month, 5)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Booked' },
  { hallId: 'th-gandhinagar', date: formatDate(new Date(year, month, 10)), shifts: ['Morning', 'Afternoon'], status: 'Pending' },
  { hallId: 'th-gandhinagar', date: formatDate(new Date(year, month, 15)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Blocked' },

  // GUDA Party Plot, Sargasan (pp-sargasan)
  { hallId: 'pp-sargasan', date: formatDate(new Date(year, month, 7)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Booked' },
  { hallId: 'pp-sargasan', date: formatDate(new Date(year, month, 12)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Pending' },
  { hallId: 'pp-sargasan', date: formatDate(new Date(year, month, 20)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Booked' },

  // Dr. Babasaheb Ambedkar Hall (au-ambedkar)
  { hallId: 'au-ambedkar', date: formatDate(new Date(year, month, 8)), shifts: ['Morning', 'Afternoon'], status: 'Booked' },
  { hallId: 'au-ambedkar', date: formatDate(new Date(year, month, 18)), shifts: ['Evening'], status: 'Pending' },
  { hallId: 'au-ambedkar', date: formatDate(new Date(year, month, 25)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Blocked' },

  // Gandhinagar Muncipal corporation hall (au-gmc)
  { hallId: 'au-gmc', date: formatDate(new Date(year, month, 6)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Booked' },
  { hallId: 'au-gmc', date: formatDate(new Date(year, month, 16)), shifts: ['Morning'], status: 'Pending' },
  
  // Rangmanch, Sector 22 (pp-rangmanch-22)
  { hallId: 'pp-rangmanch-22', date: formatDate(new Date(year, month, 3)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Booked' },
  { hallId: 'pp-rangmanch-22', date: formatDate(new Date(year, month, 14)), shifts: ['Morning', 'Afternoon', 'Evening'], status: 'Pending' },

];


export const shifts: Shift[] = ['Morning', 'Afternoon', 'Evening'];

export const purposes: string[] = [
    "Marriage",
    "Reception",
    "Engagement",
    "Birthday Party",
    "Corporate Event",
    "Seminar",
    "Conference",
    "Cultural Event",
    "Exhibition",
    "Religious Function"
];

    