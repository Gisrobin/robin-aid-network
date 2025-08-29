import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Cause, Donation, Testimonial, AppContextType } from '../types';
import { mockCauses, mockDonations, mockTestimonials } from '../data/mockData';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [causes, setCauses] = useState<Cause[]>(mockCauses);
  const [donations, setDonations] = useState<Donation[]>(mockDonations);
  const [testimonials] = useState<Testimonial[]>(mockTestimonials);

  const addDonation = (donation: Omit<Donation, 'id' | 'createdAt'>) => {
    const newDonation: Donation = {
      ...donation,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    
    setDonations(prev => [...prev, newDonation]);
    
    // Update cause current amount
    setCauses(prev => prev.map(cause => 
      cause.id === donation.causeId 
        ? { ...cause, currentAmount: cause.currentAmount + donation.amount }
        : cause
    ));
  };

  const updateCause = (id: string, updates: Partial<Cause>) => {
    setCauses(prev => prev.map(cause => 
      cause.id === id 
        ? { ...cause, ...updates, updatedAt: new Date().toISOString() }
        : cause
    ));
  };

  const addCause = (cause: Omit<Cause, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newCause: Cause = {
      ...cause,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setCauses(prev => [...prev, newCause]);
  };

  const deleteCause = (id: string) => {
    setCauses(prev => prev.filter(cause => cause.id !== id));
  };

  const value: AppContextType = {
    causes,
    donations,
    testimonials,
    addDonation,
    updateCause,
    addCause,
    deleteCause
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};