import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Target } from 'lucide-react';
import { Cause } from '../../types';
import ProgressBar from './ProgressBar';
import Button from './Button';

interface CauseCardProps {
  cause: Cause;
  showFullDescription?: boolean;
}

const CauseCard: React.FC<CauseCardProps> = ({ cause, showFullDescription = false }) => {
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <img
          src={cause.image}
          alt={cause.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
            {cause.category}
          </span>
        </div>
        {cause.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
          {cause.title}
        </h3>
        
        <p className="text-gray-600 mb-4 line-clamp-2">
          {showFullDescription ? cause.longDescription : cause.description}
        </p>

        {/* Progress */}
        <ProgressBar
          current={cause.currentAmount}
          goal={cause.goalAmount}
          className="mb-4"
        />

        {/* Stats */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>Updated {formatDate(cause.updatedAt)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Target className="h-4 w-4" />
            <span>Goal: {formatCurrency(cause.goalAmount)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <Link
            to={`/donate?cause=${cause.id}`}
            className="flex-1"
          >
            <Button variant="primary" className="w-full">
              Donate Now
            </Button>
          </Link>
          <Link
            to={`/causes/${cause.id}`}
            className="flex-1"
          >
            <Button variant="outline" className="w-full">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CauseCard;