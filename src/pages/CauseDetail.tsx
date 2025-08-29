import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, Target, Share2, ArrowLeft } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProgressBar from '../components/UI/ProgressBar';
import Button from '../components/UI/Button';
import TestimonialCard from '../components/UI/TestimonialCard';

const CauseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { causes, donations, testimonials } = useApp();

  const cause = causes.find(c => c.id === id);
  const causeTestimonials = testimonials.filter(t => t.causeId === id);
  const causeDonations = donations.filter(d => d.causeId === id && d.status === 'completed');

  if (!cause) {
    return <Navigate to="/causes" replace />;
  }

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

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: cause.title,
        text: cause.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/causes"
          className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Causes
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="relative h-80 rounded-xl overflow-hidden mb-6">
            <img
              src={cause.image}
              alt={cause.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
              <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block">
                {cause.category}
              </span>
              {cause.featured && (
                <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-2 inline-block ml-2">
                  Featured
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                {cause.title}
              </h1>
              <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>Updated {formatDate(cause.updatedAt)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Target className="h-4 w-4" />
                  <span>Goal: {formatCurrency(cause.goalAmount)}</span>
                </div>
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-1 hover:text-emerald-600 transition-colors"
                >
                  <Share2 className="h-4 w-4" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            <div className="lg:w-80">
              <div className="bg-white p-6 rounded-xl shadow-sm border">
                <ProgressBar
                  current={cause.currentAmount}
                  goal={cause.goalAmount}
                  className="mb-6"
                />
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Donors</span>
                    <span className="font-semibold">{causeDonations.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Days Active</span>
                    <span className="font-semibold">
                      {Math.floor((Date.now() - new Date(cause.createdAt).getTime()) / (1000 * 60 * 60 * 24))}
                    </span>
                  </div>
                </div>
                <Link to={`/donate?cause=${cause.id}`}>
                  <Button className="w-full" size="lg">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="prose prose-lg max-w-none mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About This Cause</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {cause.longDescription}
          </p>
        </div>

        {/* Recent Donations */}
        {causeDonations.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Donations</h2>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="space-y-4">
                {causeDonations
                  .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                  .slice(0, 5)
                  .map((donation) => (
                    <div key={donation.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
                      <div>
                        <p className="font-medium text-gray-900">
                          {donation.anonymous ? 'Anonymous' : donation.donorName}
                        </p>
                        {donation.message && (
                          <p className="text-sm text-gray-600 mt-1">"{donation.message}"</p>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-emerald-600">
                          {formatCurrency(donation.amount)}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(donation.createdAt)}
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Testimonials */}
        {causeTestimonials.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Impact Stories</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {causeTestimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.id} testimonial={testimonial} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CauseDetail;