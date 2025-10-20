// Sample approved reviews for demonstration
export const sampleApprovedReviews = [
  {
    id: 'sample-1',
    name: 'Alemayehu Tadesse',
    email: 'alemayehu@example.com',
    service: 'restaurant',
    rating: 5,
    title: 'Exceptional Ethiopian Cuisine',
    comment: 'The injera was perfect and the staff was incredibly welcoming. The traditional coffee ceremony was a highlight of our visit. Will definitely return!',
    date: '2024-01-15T10:30:00Z',
    status: 'approved',
    helpful: 12,
    verified: true
  },
  {
    id: 'sample-2',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    service: 'hotel',
    rating: 5,
    title: 'Beautiful Hotel Experience',
    comment: 'Beautiful hotel with modern amenities. The room was spacious and clean. The coffee service in the morning was outstanding! The staff went above and beyond.',
    date: '2024-01-10T14:20:00Z',
    status: 'approved',
    helpful: 8,
    verified: true
  },
  {
    id: 'sample-3',
    name: 'Michael Chen',
    email: 'michael@example.com',
    service: 'room-service',
    rating: 4,
    title: 'Great Room Service',
    comment: 'Great location near the airport. The room service was prompt and the food quality was excellent. Highly recommend for business travelers.',
    date: '2024-01-08T16:45:00Z',
    status: 'approved',
    helpful: 15,
    verified: true
  },
  {
    id: 'sample-4',
    name: 'Fatima Ahmed',
    email: 'fatima@example.com',
    service: 'hotel',
    rating: 5,
    title: 'Amazing Hospitality',
    comment: 'Amazing hospitality! The staff went above and beyond to make our stay comfortable. The traditional coffee ceremony was a highlight of our stay.',
    date: '2024-01-05T09:15:00Z',
    status: 'approved',
    helpful: 20,
    verified: true
  },
  {
    id: 'sample-5',
    name: 'David Wilson',
    email: 'david@example.com',
    service: 'restaurant',
    rating: 4,
    title: 'Delicious Traditional Food',
    comment: 'Good value for money. The restaurant has a great variety of dishes. The kitfo was particularly delicious. Would visit again.',
    date: '2024-01-03T19:30:00Z',
    status: 'approved',
    helpful: 6,
    verified: true
  },
  {
    id: 'sample-6',
    name: 'Grace Mwangi',
    email: 'grace@example.com',
    service: 'hotel',
    rating: 5,
    title: 'Outstanding Experience',
    comment: 'Outstanding experience from check-in to check-out. The staff is professional and friendly. The room was immaculate and the amenities exceeded expectations.',
    date: '2024-01-01T11:00:00Z',
    status: 'approved',
    helpful: 18,
    verified: true
  }
];

// Initialize sample reviews if none exist
export const initializeSampleReviews = () => {
  const existingApproved = JSON.parse(localStorage.getItem('approvedReviews') || '[]');
  if (existingApproved.length === 0) {
    localStorage.setItem('approvedReviews', JSON.stringify(sampleApprovedReviews));
  }
};
