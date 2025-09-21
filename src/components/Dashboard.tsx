import React from 'react';
import { FileText, CheckCircle, Clock, AlertCircle, TrendingUp, Users, MapPin } from 'lucide-react';
import type { Document, Scheme, Notification } from '../types';

interface DashboardProps {
  documents: Document[];
  schemes: Scheme[];
  notifications: Notification[];
  onTabChange: (tab: string) => void;
}

export default function Dashboard({ documents, schemes, notifications, onTabChange }: DashboardProps) {
  const stats = [
    {
      label: 'Total Documents',
      value: documents.length,
      icon: FileText,
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Verified',
      value: documents.filter(d => d.status === 'verified').length,
      icon: CheckCircle,
      color: 'bg-green-500',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Pending',
      value: documents.filter(d => d.status === 'pending').length,
      icon: Clock,
      color: 'bg-yellow-500',
      bgColor: 'bg-yellow-50'
    },
    {
      label: 'Eligible Schemes',
      value: schemes.filter(s => s.status === 'eligible').length,
      icon: TrendingUp,
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50'
    }
  ];

  const recentNotifications = notifications.slice(0, 3);
  const eligibleSchemes = schemes.filter(s => s.status === 'eligible').slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 via-green-500 to-emerald-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome to MatchMitra</h1>
            <p className="text-green-100 text-lg">AI-Powered FRA Atlas & WebGIS Decision Support System</p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <MapPin className="w-10 h-10 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${stat.bgColor} rounded-xl p-6 border border-opacity-20`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Notifications */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Recent Notifications</h2>
            <button 
              onClick={() => alert('Notifications feature coming soon!')}
              className="text-green-600 text-sm font-medium hover:text-green-700"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentNotifications.map((notification) => (
              <div key={notification.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`p-2 rounded-full ${
                  notification.type === 'scheme' ? 'bg-green-100 text-green-600' :
                  notification.type === 'document' ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  <AlertCircle className="w-4 h-4" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800 text-sm">{notification.title}</h3>
                  <p className="text-gray-600 text-xs mt-1">{notification.message}</p>
                  <p className="text-gray-400 text-xs mt-1">{notification.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Eligible Schemes */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-800">Eligible Schemes</h2>
            <button 
              onClick={() => onTabChange('schemes')}
              className="text-green-600 text-sm font-medium hover:text-green-700"
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {eligibleSchemes.map((scheme) => (
              <div key={scheme.id} className="p-4 border border-green-200 rounded-lg bg-green-50">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-green-800">{scheme.name}</h3>
                  <span className="px-2 py-1 bg-green-200 text-green-800 text-xs rounded-full">
                    Eligible
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-2">{scheme.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 text-sm font-medium">Benefits: {scheme.benefits}</span>
                  {scheme.deadline && (
                    <span className="text-red-600 text-xs">
                      Deadline: {scheme.deadline}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-yellow-50 to-green-50 rounded-xl p-6 border border-yellow-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => onTabChange('documents')}
            className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 text-left"
          >
            <FileText className="w-8 h-8 text-green-600 mb-2" />
            <h3 className="font-semibold text-gray-800">Upload Document</h3>
            <p className="text-gray-600 text-sm">Submit FRA documents for verification</p>
          </button>
          <button 
            onClick={() => onTabChange('assets')}
            className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 text-left"
          >
            <MapPin className="w-8 h-8 text-blue-600 mb-2" />
            <h3 className="font-semibold text-gray-800">View Assets</h3>
            <p className="text-gray-600 text-sm">Explore asset mapping visualization</p>
          </button>
          <button 
            onClick={() => onTabChange('schemes')}
            className="p-4 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 text-left"
          >
            <Users className="w-8 h-8 text-purple-600 mb-2" />
            <h3 className="font-semibold text-gray-800">Check Schemes</h3>
            <p className="text-gray-600 text-sm">Discover eligible government schemes</p>
          </button>
        </div>
      </div>
    </div>
  );
}