import React from 'react';
import { Quote, User as UserIcon } from 'lucide-react';
import { Testimonial } from '../../types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Quote Icon */}
      <Quote className="h-8 w-8 text-emerald-500 mb-4" />
      
      {/* Message */}
      <p className="text-gray-700 mb-6 italic leading-relaxed">
        "{testimonial.message}"
      </p>
      
      {/* Author */}
      <div className="flex items-center space-x-4">
        {testimonial.image ? (
          <img
            src={testimonial.image}
            alt={testimonial.name}
            className="w-12 h-12 rounded-full object-cover"
          />
        ) : (
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <UserIcon className="h-6 w-6 text-emerald-600" />
          </div>
        )}
        
        <div>
          <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
          <p className="text-sm text-gray-500 capitalize">
            {testimonial.role === 'donor' ? 'Supporter' : 'Beneficiary'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;