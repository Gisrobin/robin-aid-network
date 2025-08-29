import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { CreditCard, DollarSign, Heart, Lock, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DonationFormData } from '../types';
import Button from '../components/UI/Button';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Donate: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { causes, addDonation } = useApp();
  
  const selectedCauseId = searchParams.get('cause');
  const selectedCause = causes.find(c => c.id === selectedCauseId);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<DonationFormData>({
    amount: 25,
    donorName: '',
    donorEmail: '',
    message: '',
    anonymous: false,
    paymentMethod: 'stripe'
  });

  const predefinedAmounts = [25, 50, 100, 250, 500, 1000];

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleAmountChange = (amount: number) => {
    setFormData(prev => ({ ...prev, amount }));
  };

  const handleInputChange = (field: keyof DonationFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep = (stepNumber: number): boolean => {
    switch (stepNumber) {
      case 1:
        return formData.amount > 0;
      case 2:
        return formData.donorName.trim() !== '' && 
               formData.donorEmail.trim() !== '' && 
               /\S+@\S+\.\S+/.test(formData.donorEmail);
      case 3:
        return selectedCauseId !== null;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!selectedCauseId) return;

    setLoading(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    addDonation({
      causeId: selectedCauseId,
      donorName: formData.donorName,
      donorEmail: formData.donorEmail,
      amount: formData.amount,
      message: formData.message,
      anonymous: formData.anonymous,
      paymentMethod: formData.paymentMethod,
      status: 'completed'
    });

    setLoading(false);
    setStep(4);
  };

  useEffect(() => {
    // If no cause is selected, redirect to causes page
    if (!selectedCauseId) {
      navigate('/causes');
    }
  }, [selectedCauseId, navigate]);

  if (!selectedCause) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= stepNumber 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {step > stepNumber ? <CheckCircle className="h-6 w-6" /> : stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-16 h-1 mx-4 ${
                    step > stepNumber ? 'bg-emerald-500' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center space-x-24 mt-4">
            <span className={`text-sm ${step >= 1 ? 'text-emerald-600' : 'text-gray-500'}`}>
              Amount
            </span>
            <span className={`text-sm ${step >= 2 ? 'text-emerald-600' : 'text-gray-500'}`}>
              Details
            </span>
            <span className={`text-sm ${step >= 3 ? 'text-emerald-600' : 'text-gray-500'}`}>
              Payment
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-8">
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Choose Donation Amount
                  </h2>
                  
                  {/* Predefined Amounts */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                    {predefinedAmounts.map((amount) => (
                      <button
                        key={amount}
                        onClick={() => handleAmountChange(amount)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          formData.amount === amount
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : 'border-gray-200 hover:border-emerald-300'
                        }`}
                      >
                        {formatCurrency(amount)}
                      </button>
                    ))}
                  </div>

                  {/* Custom Amount */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Or enter custom amount
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="number"
                        min="1"
                        value={formData.amount}
                        onChange={(e) => handleAmountChange(Number(e.target.value))}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Enter amount"
                      />
                    </div>
                  </div>

                  <Button
                    onClick={handleNext}
                    className="w-full"
                    size="lg"
                    disabled={!validateStep(1)}
                  >
                    Continue
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Your Information
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={formData.donorName}
                        onChange={(e) => handleInputChange('donorName', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.donorEmail}
                        onChange={(e) => handleInputChange('donorEmail', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message (Optional)
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        rows={3}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                        placeholder="Share why you're supporting this cause..."
                      />
                    </div>

                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        id="anonymous"
                        checked={formData.anonymous}
                        onChange={(e) => handleInputChange('anonymous', e.target.checked)}
                        className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
                      />
                      <label htmlFor="anonymous" className="ml-2 text-sm text-gray-700">
                        Make my donation anonymous
                      </label>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={handleBack} variant="outline" className="flex-1">
                      Back
                    </Button>
                    <Button
                      onClick={handleNext}
                      className="flex-1"
                      disabled={!validateStep(2)}
                    >
                      Continue
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Payment Method
                  </h2>

                  {/* Payment Methods */}
                  <div className="space-y-4 mb-6">
                    <button
                      onClick={() => handleInputChange('paymentMethod', 'stripe')}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        formData.paymentMethod === 'stripe'
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-gray-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <CreditCard className="h-6 w-6 text-blue-600" />
                        <div>
                          <p className="font-semibold">Credit/Debit Card</p>
                          <p className="text-sm text-gray-600">Secure payment via Stripe</p>
                        </div>
                      </div>
                    </button>

                    <button
                      onClick={() => handleInputChange('paymentMethod', 'paypal')}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        formData.paymentMethod === 'paypal'
                          ? 'border-emerald-500 bg-emerald-50'
                          : 'border-gray-200 hover:border-emerald-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-6 h-6 bg-blue-600 rounded"></div>
                        <div>
                          <p className="font-semibold">PayPal</p>
                          <p className="text-sm text-gray-600">Pay with your PayPal account</p>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Security Notice */}
                  <div className="bg-gray-50 p-4 rounded-lg mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Lock className="h-4 w-4" />
                      <span>Your payment information is secure and encrypted</span>
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <Button onClick={handleBack} variant="outline" className="flex-1">
                      Back
                    </Button>
                    <Button
                      onClick={handleSubmit}
                      className="flex-1"
                      loading={loading}
                    >
                      {loading ? 'Processing...' : `Donate ${formatCurrency(formData.amount)}`}
                    </Button>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="text-center">
                  <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Thank You for Your Donation!
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Your generous donation of {formatCurrency(formData.amount)} to "{selectedCause.title}" 
                    has been successfully processed. You'll receive an email confirmation shortly.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button onClick={() => navigate('/causes')}>
                      Explore More Causes
                    </Button>
                    <Button onClick={() => navigate('/')} variant="outline">
                      Return Home
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Donation Summary
              </h3>
              
              <div className="mb-4">
                <img
                  src={selectedCause.image}
                  alt={selectedCause.title}
                  className="w-full h-32 object-cover rounded-lg mb-3"
                />
                <h4 className="font-medium text-gray-900 mb-2">
                  {selectedCause.title}
                </h4>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {selectedCause.description}
                </p>
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Donation Amount:</span>
                  <span className="font-semibold">{formatCurrency(formData.amount)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Processing Fee:</span>
                  <span className="font-semibold">$0.00</span>
                </div>
                <div className="border-t pt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total:</span>
                    <span className="font-bold text-emerald-600">{formatCurrency(formData.amount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;