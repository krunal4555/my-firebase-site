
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

const today = new Date();
const year = today.getFullYear();
const month = today.getMonth();

function formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
}

const statuses: BookingStatus[] = ['Booked', 'Blocked', 'Pending'];
const allHalls = halls.map(h => h.id);

const generatedBookings: Booking[] = [];
const bookingDates = new Set<string>();

// Generate more varied bookings for the current month
for (let i = 0; i < 25; i++) {
    const hallId = allHalls[Math.floor(Math.random() * allHalls.length)];
    // Get a random day of the current month, ensuring it's after today
    const day = Math.floor(Math.random() * (31 - today.getDate())) + today.getDate();
    const date = new Date(year, month, day);
    
    if (date.getMonth() !== month) continue; // Ensure we don't spill into next month
    
    const dateString = formatDate(date);
    const dateKey = `${hallId}-${dateString}`;

    if (!bookingDates.has(dateKey)) {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        generatedBookings.push({
            hallId,
            date: dateString,
            status: status
        });
        bookingDates.add(dateKey);
    }
}


export const bookings: Booking[] = [
    // Add some guaranteed bookings for consistent testing
    { hallId: 'th-gandhinagar', date: formatDate(new Date(year, month, 5)), status: 'Booked' },
    { hallId: 'th-gandhinagar', date: formatDate(new Date(year, month, 10)), status: 'Pending' },
    { hallId: 'th-gandhinagar', date: formatDate(new Date(year, month, 15)), status: 'Blocked' },
    { hallId: 'pp-sargasan', date: formatDate(new Date(year, month, 7)), status: 'Booked' },
    { hallId: 'au-gmc', date: formatDate(new Date(year, month, 16)), status: 'Pending' },
    ...generatedBookings
].filter((booking, index, self) => 
    index === self.findIndex((b) => (
        b.date === booking.date && b.hallId === booking.hallId
    ))
);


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
