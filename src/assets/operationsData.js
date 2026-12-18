export const INITIAL_ADMIN_SERVICES = [
  { id: 'svc-1', name: 'Retail Banking', category: 'Banking', duration: 12, status: 'Active' },
  { id: 'svc-2', name: 'Account & KYC Services', category: 'Banking', duration: 18, status: 'Active' },
  { id: 'svc-3', name: 'Outpatient Diagnostics', category: 'Healthcare', duration: 10, status: 'Active' },
  { id: 'svc-4', name: 'Passport & Civil Registry', category: 'Government', duration: 15, status: 'Paused' },
];

export const INITIAL_ADMIN_COUNTERS = [
  { id: 'ctr-a', name: 'Counter 01', staff: 'Priya Nair', serving: 'A-042', status: 'Busy' },
  { id: 'ctr-b', name: 'Counter 02', staff: 'Marcus Vance', serving: '—', status: 'Available' },
  { id: 'ctr-c', name: 'Counter 03', staff: 'Elena Rostova', serving: 'C-019', status: 'Busy' },
  { id: 'ctr-d', name: 'Counter 04', staff: 'Unassigned', serving: '—', status: 'Offline' },
];

export const INITIAL_ADMIN_TOKENS = [
  { id: 'tok-1', token: 'A-047', visitor: 'Aarav Mehta', service: 'Retail Banking', counter: 'Counter 01', time: '10:14 AM', status: 'Waiting', phone: '+1 (555) 234-8910' },
  { id: 'tok-2', token: 'B-118', visitor: 'Nina Patel', service: 'Outpatient Diagnostics', counter: 'Counter 04', time: '10:08 AM', status: 'Serving', phone: '+1 (555) 234-0102' },
  { id: 'tok-3', token: 'C-025', visitor: 'Jordan Alvarez', service: 'Passport & Civil Registry', counter: 'Counter 03', time: '09:52 AM', status: 'Completed', phone: '+1 (555) 234-8922' },
  { id: 'tok-4', token: 'A-046', visitor: 'Sana Kapoor', service: 'Account & KYC Services', counter: 'Counter 01', time: '09:45 AM', status: 'Waiting', phone: '+1 (555) 234-8951' },
  { id: 'tok-5', token: 'D-073', visitor: 'Daniel Kim', service: 'Retail Banking', counter: 'Counter 02', time: '09:32 AM', status: 'Cancelled', phone: '+1 (555) 234-8944' },
  { id: 'tok-6', token: 'B-117', visitor: 'Maya Singh', service: 'Outpatient Diagnostics', counter: 'Counter 04', time: '09:26 AM', status: 'Completed', phone: '+1 (555) 234-8973' },
];

export const INITIAL_STAFF_QUEUE = [
  { tokenNumber: 'A-042', visitor: 'Priya Nair', service: 'Wire Transfer Verification', booked: '10:02 AM', wait: 'Serving now', status: 'serving' },
  { tokenNumber: 'A-043', visitor: 'Marcus Vance', service: 'New Savings Account', booked: '10:05 AM', wait: '2 min', status: 'waiting' },
  { tokenNumber: 'A-044', visitor: 'Elena Rostova', service: 'PIN & Card Issue', booked: '10:08 AM', wait: '6 min', status: 'waiting' },
  { tokenNumber: 'A-045', visitor: 'Daniel Kim', service: 'Loan Document Review', booked: '10:11 AM', wait: '10 min', status: 'waiting' },
  { tokenNumber: 'A-046', visitor: 'Sana Kapoor', service: 'KYC Update', booked: '10:13 AM', wait: '14 min', status: 'waiting' },
  { tokenNumber: 'A-047', visitor: 'Aarav Mehta', service: 'Debit Card Replacement', booked: '10:14 AM', wait: '18 min', status: 'waiting' },
];
