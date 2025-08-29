import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, DollarSign, Users, Target } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { Cause } from '../types';
import Button from '../components/UI/Button';
import ProgressBar from '../components/UI/ProgressBar';

const Admin: React.FC = () => {
  const { user } = useAuth();
  const { causes, donations, addCause, updateCause, deleteCause } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCauseForm, setShowCauseForm] = useState(false);
  const [editingCause, setEditingCause] = useState<Cause | null>(null);

  // Check if user is admin
  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  const totalRaised = donations.reduce((sum, d) => sum + d.amount, 0);
  const totalDonors = new Set(donations.map(d => d.donorEmail)).size;
  const activeCauses = causes.length;
  const completedDonations = donations.filter(d => d.status === 'completed').length;

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const CauseForm: React.FC<{ cause?: Cause; onClose: () => void }> = ({ cause, onClose }) => {
    const [formData, setFormData] = useState({
      title: cause?.title || '',
      description: cause?.description || '',
      longDescription: cause?.longDescription || '',
      image: cause?.image || '',
      goalAmount: cause?.goalAmount || 10000,
      category: cause?.category || '',
      featured: cause?.featured || false
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (cause) {
        updateCause(cause.id, formData);
      } else {
        addCause({
          ...formData,
          currentAmount: 0
        });
      }
      
      onClose();
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-screen overflow-y-auto">
          <h3 className="text-xl font-bold mb-4">
            {cause ? 'Edit Cause' : 'Add New Cause'}
          </h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Short Description</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                rows={2}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Long Description</label>
              <textarea
                value={formData.longDescription}
                onChange={(e) => setFormData(prev => ({ ...prev, longDescription: e.target.value }))}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Goal Amount</label>
                <input
                  type="number"
                  value={formData.goalAmount}
                  onChange={(e) => setFormData(prev => ({ ...prev, goalAmount: Number(e.target.value) }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                  min="1"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-emerald-500 focus:border-emerald-500"
                required
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="featured"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded"
              />
              <label htmlFor="featured" className="ml-2 text-sm text-gray-700">
                Featured cause
              </label>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">
                {cause ? 'Update' : 'Add'} Cause
              </Button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage causes, donations, and view analytics</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="bg-emerald-100 p-3 rounded-lg">
                <DollarSign className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Raised</p>
                <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRaised)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Donors</p>
                <p className="text-2xl font-bold text-gray-900">{totalDonors}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Target className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Active Causes</p>
                <p className="text-2xl font-bold text-gray-900">{activeCauses}</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Donations</p>
                <p className="text-2xl font-bold text-gray-900">{completedDonations}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'overview', label: 'Overview' },
              { key: 'causes', label: 'Causes' },
              { key: 'donations', label: 'Donations' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.key
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Recent Donations */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Donations</h3>
                <div className="space-y-4">
                  {donations
                    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                    .slice(0, 5)
                    .map((donation) => (
                      <div key={donation.id} className="flex justify-between items-center py-2">
                        <div>
                          <p className="font-medium">{donation.anonymous ? 'Anonymous' : donation.donorName}</p>
                          <p className="text-sm text-gray-500">
                            {causes.find(c => c.id === donation.causeId)?.title}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-emerald-600">{formatCurrency(donation.amount)}</p>
                          <p className="text-xs text-gray-500">{donation.status}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Top Performing Causes */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Causes</h3>
                <div className="space-y-4">
                  {causes
                    .sort((a, b) => (b.currentAmount / b.goalAmount) - (a.currentAmount / a.goalAmount))
                    .slice(0, 3)
                    .map((cause) => (
                      <div key={cause.id}>
                        <div className="flex justify-between items-center mb-2">
                          <p className="font-medium truncate">{cause.title}</p>
                          <p className="text-sm text-gray-500">
                            {Math.round((cause.currentAmount / cause.goalAmount) * 100)}%
                          </p>
                        </div>
                        <ProgressBar
                          current={cause.currentAmount}
                          goal={cause.goalAmount}
                          showLabel={false}
                        />
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'causes' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Manage Causes</h3>
              <Button onClick={() => setShowCauseForm(true)}>
                <Plus className="h-5 w-5 mr-2" />
                Add Cause
              </Button>
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cause
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Progress
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {causes.map((cause) => (
                      <tr key={cause.id}>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <img
                              src={cause.image}
                              alt={cause.title}
                              className="h-12 w-12 object-cover rounded-lg mr-4"
                            />
                            <div>
                              <p className="font-medium text-gray-900">{cause.title}</p>
                              <p className="text-sm text-gray-500">{cause.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="w-32">
                            <ProgressBar
                              current={cause.currentAmount}
                              goal={cause.goalAmount}
                              showLabel={false}
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatCurrency(cause.currentAmount)} / {formatCurrency(cause.goalAmount)}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              cause.featured
                                ? 'bg-orange-100 text-orange-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {cause.featured ? 'Featured' : 'Regular'}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => {
                                setEditingCause(cause);
                                setShowCauseForm(true);
                              }}
                              className="text-blue-600 hover:text-blue-700"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this cause?')) {
                                  deleteCause(cause.id);
                                }
                              }}
                              className="text-red-600 hover:text-red-700"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'donations' && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">All Donations</h3>
            
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Donor
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Cause
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {donations
                      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                      .map((donation) => (
                        <tr key={donation.id}>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900">
                                {donation.anonymous ? 'Anonymous' : donation.donorName}
                              </p>
                              <p className="text-sm text-gray-500">{donation.donorEmail}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-900">
                              {causes.find(c => c.id === donation.causeId)?.title}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-semibold text-emerald-600">
                              {formatCurrency(donation.amount)}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              donation.status === 'completed'
                                ? 'bg-green-100 text-green-800'
                                : donation.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {donation.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {new Date(donation.createdAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Cause Form Modal */}
        {showCauseForm && (
          <CauseForm
            cause={editingCause || undefined}
            onClose={() => {
              setShowCauseForm(false);
              setEditingCause(null);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default Admin;