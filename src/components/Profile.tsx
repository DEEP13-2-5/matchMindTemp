import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Edit, Save, X, FileText, Award, Map } from 'lucide-react';
import type { UserProfile, Document, Scheme, Asset } from '../types';

interface ProfileProps {
  profile: UserProfile;
  schemes: Scheme[];
  assets: Asset[];
  onProfileUpdate: (profile: UserProfile) => void;
}

export default function Profile({ profile, schemes, assets, onProfileUpdate }: ProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleSave = () => {
    onProfileUpdate(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  const getUserTypeLabel = (userType: string) => {
    switch (userType) {
      case 'patta_holder':
        return 'FRA Patta Holder';
      case 'government_official':
        return 'Government Official';
      case 'ngo':
        return 'NGO Representative';
      default:
        return 'User';
    }
  };

  const getUserTypeColor = (userType: string) => {
    switch (userType) {
      case 'patta_holder':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'government_official':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'ngo':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const stats = [
    {
      label: 'Documents',
      value: profile.documents.length,
      verified: profile.documents.filter(d => d.status === 'verified').length,
      icon: FileText,
      color: 'text-blue-600'
    },
    {
      label: 'Eligible Schemes',
      value: schemes.filter(s => s.status === 'eligible').length,
      verified: schemes.filter(s => s.status === 'approved').length,
      icon: Award,
      color: 'text-green-600'
    },
    {
      label: 'Assets Mapped',
      value: assets.length,
      verified: assets.filter(a => a.status === 'verified').length,
      icon: Map,
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 rounded-2xl p-6 text-white">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{profile.name}</h1>
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border bg-white/20 text-white border-white/30 mt-2`}>
                {getUserTypeLabel(profile.userType)}
              </span>
            </div>
          </div>
          <div className="mt-4 md:mt-0">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors duration-200"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleSave}
                  className="flex items-center px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors duration-200"
                >
                  <Save className="w-4 h-4 mr-2" />
                  Save
                </button>
                <button
                  onClick={handleCancel}
                  className="flex items-center px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-colors duration-200"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-4">
                <Icon className={`w-8 h-8 ${stat.color}`} />
                <div className="text-right">
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Verified:</span>
                <span className="font-medium text-green-600">{stat.verified}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Profile Information</h2>
          
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-gray-600 flex items-center mb-2">
                <User className="w-4 h-4 mr-2" />
                Full Name
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-800 font-medium">{profile.name}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 flex items-center mb-2">
                <Mail className="w-4 h-4 mr-2" />
                Email Address
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-800 font-medium">{profile.email}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 flex items-center mb-2">
                <Phone className="w-4 h-4 mr-2" />
                Phone Number
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-800 font-medium">{profile.phone}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 flex items-center mb-2">
                <MapPin className="w-4 h-4 mr-2" />
                Location
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              ) : (
                <p className="text-gray-800 font-medium">{profile.location}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-600 mb-2 block">User Type</label>
              {isEditing ? (
                <select
                  value={formData.userType}
                  onChange={(e) => setFormData({ ...formData, userType: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="patta_holder">FRA Patta Holder</option>
                  <option value="government_official">Government Official</option>
                  <option value="ngo">NGO Representative</option>
                </select>
              ) : (
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getUserTypeColor(profile.userType)}`}>
                  {getUserTypeLabel(profile.userType)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Recent Activity</h2>
          
          <div className="space-y-4">
            {profile.documents.slice(0, 3).map((doc) => (
              <div key={doc.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{doc.name}</p>
                  <p className="text-xs text-gray-600">Uploaded on {doc.uploadDate}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  doc.status === 'verified' ? 'bg-green-100 text-green-800' :
                  doc.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {doc.status}
                </span>
              </div>
            ))}

            {schemes.filter(s => s.status === 'eligible').slice(0, 2).map((scheme) => (
              <div key={scheme.id} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <Award className="w-5 h-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">New scheme available</p>
                  <p className="text-xs text-gray-600">{scheme.name}</p>
                </div>
                <span className="px-2 py-1 bg-green-200 text-green-800 text-xs rounded-full font-medium">
                  Eligible
                </span>
              </div>
            ))}

            {profile.documents.length === 0 && schemes.filter(s => s.status === 'eligible').length === 0 && (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-500">No recent activity</p>
                <p className="text-gray-400 text-sm">Upload documents or check schemes to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}