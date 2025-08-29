import { Cause, Testimonial, Donation } from '../types';

export const mockCauses: Cause[] = [
  {
    id: '1',
    title: 'Clean Water for Rural Communities',
    description: 'Providing clean, safe drinking water to remote villages',
    longDescription: 'Access to clean water is a fundamental human right, yet millions of people worldwide still lack this basic necessity. Our Clean Water initiative focuses on building sustainable water systems in rural communities, including well drilling, water purification systems, and maintenance training for local residents. Each contribution directly funds equipment, materials, and expertise needed to transform entire communities.',
    image: 'https://images.pexels.com/photos/3889847/pexels-photo-3889847.jpeg?auto=compress&cs=tinysrgb&w=800',
    goalAmount: 50000,
    currentAmount: 32500,
    category: 'Water & Sanitation',
    featured: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '2',
    title: 'Education for Every Child',
    description: 'Supporting underprivileged children with school supplies and scholarships',
    longDescription: 'Education is the key to breaking the cycle of poverty. Our Education for Every Child program provides school supplies, uniforms, textbooks, and scholarships to children who cannot afford to attend school. We also support the construction and renovation of schools in underserved areas, ensuring that every child has access to quality education regardless of their economic background.',
    image: 'https://images.pexels.com/photos/8613097/pexels-photo-8613097.jpeg?auto=compress&cs=tinysrgb&w=800',
    goalAmount: 75000,
    currentAmount: 45200,
    category: 'Education',
    featured: true,
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-18T16:45:00Z'
  },
  {
    id: '3',
    title: 'Emergency Food Relief',
    description: 'Feeding families in crisis situations worldwide',
    longDescription: 'Natural disasters, conflicts, and economic hardships can leave families without access to basic nutrition. Our Emergency Food Relief program provides immediate food assistance to families in crisis, including emergency food packets, hot meals, and nutritional support for children and pregnant mothers. We work with local partners to ensure culturally appropriate food is distributed efficiently.',
    image: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=800',
    goalAmount: 40000,
    currentAmount: 28750,
    category: 'Food Security',
    featured: false,
    createdAt: '2024-01-05T12:00:00Z',
    updatedAt: '2024-01-17T10:20:00Z'
  },
  {
    id: '4',
    title: 'Healthcare Access Initiative',
    description: 'Mobile clinics bringing medical care to remote areas',
    longDescription: 'Many communities lack access to basic healthcare services due to geographic isolation or poverty. Our Healthcare Access Initiative deploys mobile medical clinics staffed with qualified healthcare professionals to provide primary care, vaccinations, maternal health services, and health education. We also support the training of community health workers to provide ongoing care.',
    image: 'https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=800',
    goalAmount: 90000,
    currentAmount: 56300,
    category: 'Healthcare',
    featured: true,
    createdAt: '2024-01-12T09:30:00Z',
    updatedAt: '2024-01-19T13:15:00Z'
  },
  {
    id: '5',
    title: 'Shelter for the Homeless',
    description: 'Providing temporary and permanent housing solutions',
    longDescription: 'Homelessness affects millions of people worldwide, leaving them vulnerable to weather, disease, and violence. Our Shelter program provides emergency accommodation, transitional housing, and permanent housing solutions for homeless individuals and families. We also offer support services including job training, counseling, and life skills education to help people rebuild their lives.',
    image: 'https://images.pexels.com/photos/8112190/pexels-photo-8112190.jpeg?auto=compress&cs=tinysrgb&w=800',
    goalAmount: 120000,
    currentAmount: 78900,
    category: 'Housing',
    featured: false,
    createdAt: '2024-01-08T15:00:00Z',
    updatedAt: '2024-01-16T11:30:00Z'
  },
  {
    id: '6',
    title: 'Environmental Conservation',
    description: 'Protecting forests and wildlife habitats',
    longDescription: 'Climate change and deforestation threaten our planet\'s biodiversity and natural resources. Our Environmental Conservation program focuses on reforestation, wildlife habitat protection, and sustainable development practices. We work with local communities to implement eco-friendly solutions that protect the environment while providing economic opportunities for residents.',
    image: 'https://images.pexels.com/photos/1578750/pexels-photo-1578750.jpeg?auto=compress&cs=tinysrgb&w=800',
    goalAmount: 65000,
    currentAmount: 38400,
    category: 'Environment',
    featured: false,
    createdAt: '2024-01-03T11:00:00Z',
    updatedAt: '2024-01-15T09:45:00Z'
  }
];

export const mockTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'donor',
    message: 'Robin Aid Network has made it so easy to contribute to causes I care about. Seeing the direct impact of my donations through their transparent reporting gives me confidence that my money is making a real difference.',
    image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
    causeId: '1'
  },
  {
    id: '2',
    name: 'Maria Santos',
    role: 'beneficiary',
    message: 'Thanks to the clean water project, our village now has access to safe drinking water for the first time in decades. My children are healthier and can focus on their studies instead of walking miles to fetch water.',
    causeId: '1'
  },
  {
    id: '3',
    name: 'David Chen',
    role: 'donor',
    message: 'I\'ve been supporting Robin Aid Network for over two years now. Their commitment to transparency and their efficient use of donations convinced me to set up a monthly recurring donation. Highly recommended!',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400',
    causeId: '2'
  },
  {
    id: '4',
    name: 'Amara Okafor',
    role: 'beneficiary',
    message: 'The education scholarship program allowed my daughter to complete her secondary education. She\'s now studying to become a nurse and wants to give back to our community. This wouldn\'t have been possible without your support.',
    causeId: '2'
  },
  {
    id: '5',
    name: 'James Mitchell',
    role: 'donor',
    message: 'What sets Robin Aid Network apart is their local approach. They work directly with communities to understand their needs and provide sustainable solutions. That\'s why I chose them as my primary charity.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const mockDonations: Donation[] = [
  {
    id: '1',
    causeId: '1',
    donorName: 'Anonymous',
    donorEmail: 'donor1@example.com',
    amount: 250,
    message: 'Keep up the great work!',
    anonymous: true,
    paymentMethod: 'paypal',
    status: 'completed',
    createdAt: '2024-01-20T10:30:00Z'
  },
  {
    id: '2',
    causeId: '2',
    donorName: 'Sarah Johnson',
    donorEmail: 'sarah.j@example.com',
    amount: 500,
    message: 'Education is so important for our future.',
    anonymous: false,
    paymentMethod: 'stripe',
    status: 'completed',
    createdAt: '2024-01-19T14:20:00Z'
  },
  {
    id: '3',
    causeId: '4',
    donorName: 'David Chen',
    donorEmail: 'david.chen@example.com',
    amount: 1000,
    message: 'Healthcare should be accessible to everyone.',
    anonymous: false,
    paymentMethod: 'paypal',
    status: 'completed',
    createdAt: '2024-01-18T16:45:00Z'
  }
];