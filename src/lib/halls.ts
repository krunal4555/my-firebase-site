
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

export type Shift = 'Morning' | 'Afternoon' | 'Evening' | 'Full Day';
export type BookingStatus = 'Booked' | 'Blocked' | 'Available' | 'Pending';

export type Booking = {
  hallId: string;
  date: string; // YYYY-MM-DD
  shifts: Shift[];
  status: BookingStatus;
};

export const hallCategories: string[] = ['Community Hall', 'Town Hall', 'Auditorium'];

export const halls: Hall[] = [
  { id: 'th-01', name: 'Tagore Memorial Hall', category: 'Town Hall', capacity: 800, location: 'Paldi', image: 'https://placehold.co/600x400', 'data-ai-hint': 'theater stage', price: 15000 },
  { id: 'th-02', name: 'Dinesh Hall', category: 'Town Hall', capacity: 700, location: 'Ashram Road', image: 'https://placehold.co/600x400', 'data-ai-hint': 'conference event', price: 12000 },
  { id: 'ch-01', name: 'Naranpura Community Hall', category: 'Community Hall', capacity: 300, location: 'Naranpura', image: 'https://placehold.co/600x400', 'data-ai-hint': 'community gathering', price: 5000 },
  { id: 'ch-02', name: 'Maninagar Community Hall', category: 'Community Hall', capacity: 400, location: 'Maninagar', image: 'https://placehold.co/600x400', 'data-ai-hint': 'wedding reception', price: 6000 },
  { id: 'au-01', name: 'Pritamnagar Auditorium', category: 'Auditorium', capacity: 500, location: 'Ellisbridge', image: 'https://placehold.co/600x400', 'data-ai-hint': 'performance seats', price: 9000 },
  { id: 'au-02', name: 'Vastrapur Amphitheatre', category: 'Auditorium', capacity: 1000, location: 'Vastrapur', image: 'https://placehold.co/600x400', 'data-ai-hint': 'outdoor concert', price: 20000 },
  { id: 'ch-03', name: 'Bodakdev Community Hall', category: 'Community Hall', capacity: 250, location: 'Bodakdev', image: 'https://placehold.co/600x400', 'data-ai-hint': 'small party', price: 4500 },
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
  // Tagore Memorial Hall (th-01) - Add more current month bookings
  { hallId: 'th-01', date: formatDate(new Date(year, month, 2)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 3)), shifts: ['Morning', 'Afternoon'], status: 'Pending' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 4)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 9)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 10)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 11)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 15)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 16)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 18)), shifts: ['Morning', 'Afternoon'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 22)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 23)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 24)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 25)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 28)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 29)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 30)), shifts: ['Morning', 'Afternoon'], status: 'Pending' },
  { hallId: 'th-01', date: formatDate(new Date(year, month, 31)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'th-01', date: formatDate(new Date(year, nextMonth, 5)), shifts: ['Evening'], status: 'Booked' },
  { hallId: 'th-01', date: formatDate(new Date(year, nextMonth, 6)), shifts: ['Full Day'], status: 'Blocked' },


  // Naranpura Community Hall (ch-01)
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 5)), shifts: ['Morning'], status: 'Booked' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 6)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 7)), shifts: ['Morning', 'Afternoon'], status: 'Pending' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 8)), shifts: ['Evening'], status: 'Pending' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 14)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 15)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 20)), shifts: ['Evening'], status: 'Pending' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month, 21)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'ch-01', date: formatDate(new Date(year, nextMonth, 10)), shifts: ['Full Day'], status: 'Blocked' },


  // Pritamnagar Auditorium (au-01)
  { hallId: 'au-01', date: formatDate(new Date(year, month, 10)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'au-01', date: formatDate(new Date(year, month, 11)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'au-01', date: formatDate(new Date(year, month, 12)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'au-01', date: formatDate(new Date(year, month, 16)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'au-01', date: formatDate(new Date(year, month, 17)), shifts: ['Afternoon', 'Evening'], status: 'Booked' },
  { hallId: 'au-01', date: formatDate(new Date(year, month, 21)), shifts: ['Afternoon', 'Evening'], status: 'Booked' },
  { hallId: 'au-01', date: formatDate(new Date(year, month, 26)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'au-01', date: formatDate(new Date(year, nextMonth, 12)), shifts: ['Morning', 'Afternoon'], status: 'Booked' },
  
  
  // Dinesh Hall (th-02)
  { hallId: 'th-02', date: formatDate(new Date(year, month, 1)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'th-02', date: formatDate(new Date(year, month, 12)), shifts: ['Morning', 'Evening'], status: 'Pending' },
  { hallId: 'th-02', date: formatDate(new Date(year, month, 13)), shifts: ['Morning'], status: 'Booked' },
  { hallId: 'th-02', date: formatDate(new Date(year, month, 22)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'th-02', date: formatDate(new Date(year, month, 28)), shifts: ['Full Day'], status: 'Booked' },
  
  // Maninagar Community Hall (ch-02)
  { hallId: 'ch-02', date: formatDate(new Date(year, month, 8)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'ch-02', date: formatDate(new Date(year, month, 15)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'ch-02', date: formatDate(new Date(year, month, 28)), shifts: ['Morning', 'Afternoon'], status: 'Pending' },
  { hallId: 'ch-02', date: formatDate(new Date(year, nextMonth, 15)), shifts: ['Morning'], status: 'Booked' },


  // Vastrapur Amphitheatre (au-02)
  { hallId: 'au-02', date: formatDate(new Date(year, month, 6)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'au-02', date: formatDate(new Date(year, month, 7)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'au-02', date: formatDate(new Date(year, month, 13)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'au-02', date: formatDate(new Date(year, month, 22)), shifts: ['Afternoon'], status: 'Pending' },
  { hallId: 'au-02', date: formatDate(new Date(year, month, 23)), shifts: ['Full Day'], status: 'Booked' },
  { hallId: 'au-02', date: formatDate(new Date(year, month, 26)), shifts: ['Morning', 'Evening'], status: 'Booked' },
  { hallId: 'au-02', date: formatDate(new Date(year, nextMonth, 18)), shifts: ['Full Day'], status: 'Booked' },


  // Bodakdev Community Hall (ch-03)
  { hallId: 'ch-03', date: formatDate(new Date(year, month, 8)), shifts: ['Morning', 'Afternoon'], status: 'Booked' },
  { hallId: 'ch-03', date: formatDate(new Date(year, month, 17)), shifts: ['Full Day'], status: 'Blocked' },
  { hallId: 'ch-03', date: formatDate(new Date(year, month, 19)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'ch-03', date: formatDate(new Date(year, month, 26)), shifts: ['Morning'], status: 'Pending' },
  { hallId: 'ch-03', date: formatDate(new Date(year, nextMonth, 20)), shifts: ['Evening'], status: 'Booked' },
  { hallId: 'ch-03', date: formatDate(new Date(year, nextMonth, 22)), shifts: ['Full Day'], status: 'Booked' },
];


export const shifts = ['Morning', 'Afternoon', 'Evening'] as const;
