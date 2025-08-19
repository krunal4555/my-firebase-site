export type Hall = {
  id: string;
  name: string;
  category: string;
  capacity: number;
  location: string;
  image: string;
  'data-ai-hint': string;
};

export type Booking = {
  hallId: string;
  date: string; // YYYY-MM-DD
  shift: 'Morning' | 'Afternoon' | 'Full Day';
};

export const hallCategories: string[] = ['Community Hall', 'Town Hall', 'Auditorium'];

export const halls: Hall[] = [
  { id: 'th-01', name: 'Tagore Memorial Hall', category: 'Town Hall', capacity: 800, location: 'Paldi', image: 'https://placehold.co/600x400', 'data-ai-hint': 'theater stage' },
  { id: 'th-02', name: 'Dinesh Hall', category: 'Town Hall', capacity: 700, location: 'Ashram Road', image: 'https://placehold.co/600x400', 'data-ai-hint': 'conference event' },
  { id: 'ch-01', name: 'Naranpura Community Hall', category: 'Community Hall', capacity: 300, location: 'Naranpura', image: 'https://placehold.co/600x400', 'data-ai-hint': 'community gathering' },
  { id: 'ch-02', name: 'Maninagar Community Hall', category: 'Community Hall', capacity: 400, location: 'Maninagar', image: 'https://placehold.co/600x400', 'data-ai-hint': 'wedding reception' },
  { id: 'au-01', name: 'Pritamnagar Auditorium', category: 'Auditorium', capacity: 500, location: 'Ellisbridge', image: 'https://placehold.co/600x400', 'data-ai-hint': 'performance seats' },
  { id: 'au-02', name: 'Vastrapur Amphitheatre', category: 'Auditorium', capacity: 1000, location: 'Vastrapur', image: 'https://placehold.co/600x400', 'data-ai-hint': 'outdoor concert' },
  { id: 'ch-03', name: 'Bodakdev Community Hall', category: 'Community Hall', capacity: 250, location: 'Bodakdev', image: 'https://placehold.co/600x400', 'data-ai-hint': 'small party' },
];

// Mock bookings for the current month
const today = new Date();
const year = today.getFullYear();
const month = today.getMonth() + 1;
const day = today.getDate();

function formatDate(d: Date): string {
    return d.toISOString().split('T')[0];
}

export const bookings: Booking[] = [
  { hallId: 'th-01', date: formatDate(new Date(year, month - 1, day + 3)), shift: 'Full Day' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month - 1, day + 5)), shift: 'Morning' },
  { hallId: 'ch-01', date: formatDate(new Date(year, month - 1, day + 7)), shift: 'Afternoon' },
  { hallId: 'au-01', date: formatDate(new Date(year, month - 1, day + 10)), shift: 'Full Day' },
  { hallId: 'th-02', date: formatDate(new Date(year, month - 1, day + 12)), shift: 'Morning' },
  { hallId: 'ch-02', date: formatDate(new Date(year, month - 1, day + 15)), shift: 'Afternoon' },
];

export const shifts = ['Morning', 'Afternoon', 'Full Day'] as const;
