export interface User {
  id: string;
  email: string;
  name: string;
  isAdmin?: boolean;
}

export interface Cause {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  goalAmount: number;
  currentAmount: number;
  category: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Donation {
  id: string;
  causeId: string;
  donorName: string;
  donorEmail: string;
  amount: number;
  message?: string;
  anonymous: boolean;
  paymentMethod: 'paypal' | 'stripe';
  status: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: 'donor' | 'beneficiary';
  message: string;
  image?: string;
  causeId?: string;
}

export interface DonationFormData {
  amount: number;
  donorName: string;
  donorEmail: string;
  message: string;
  anonymous: boolean;
  paymentMethod: 'paypal' | 'stripe';
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export interface AppContextType {
  causes: Cause[];
  donations: Donation[];
  testimonials: Testimonial[];
  addDonation: (donation: Omit<Donation, 'id' | 'createdAt'>) => void;
  updateCause: (id: string, updates: Partial<Cause>) => void;
  addCause: (cause: Omit<Cause, 'id' | 'createdAt' | 'updatedAt'>) => void;
  deleteCause: (id: string) => void;
}