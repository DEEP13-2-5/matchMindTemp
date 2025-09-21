import React, { useState } from 'react';
import { Award, Search, Filter, ExternalLink, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import type { Scheme } from '../types';

interface SchemesProps {
  schemes: Scheme[];
}

export default function Schemes({ schemes }: SchemesProps) {
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const statusTypes = ['all', 'eligible', 'applied', 'approved', 'not_eligible'];
  
  const filteredSchemes = schemes.filter(scheme => {
    const matchesFilter = filterStatus === 'all' || scheme.status === filterStatus;
    const matchesSearch = scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status: Scheme['status']) => {
    switch (status) {
      case 'eligible':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'applied':
        return <Clock className="w-5 h-5 text-blue-600" />;
      case 'approved':
        return <CheckCircle className="w-5 h-5 text-emerald-600" />;
      case 'not_eligible':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
    }
  };

  const getStatusColor = (status: Scheme['status']) => {
    switch (status) {
      case 'eligible':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'applied':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'approved':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'not_eligible':
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const getActionButton = (scheme: Scheme) => {
    switch (scheme.status) {
      case 'eligible':
        return (
          <button 
            onClick={() => onApplyScheme?.(scheme.id)}
            className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            Apply Now
          </button>
        );
      case 'applied':
        return (
          <button 
            onClick={() => onTrackApplication?.(scheme.id)}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Track Application
          </button>
        );
      case 'approved':
        return (
          <button 
            onClick={() => onViewBenefits?.(scheme.id)}
            className="w-full bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200"
          >
            View Benefits
          </button>
        );
      case 'not_eligible':
        return (
          <button 
            className="w-full bg-gray-400 text-white px-4 py-2 rounded-lg cursor-not-allowed" 
            disabled
            onClick={() => alert('You are not eligible for this scheme based on current criteria.')}
          >
            Not Eligible
          </button>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-500 to-indigo-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Government Schemes</h1>
            <p className="text-purple-100 text-lg">
              AI-powered recommendations for PM-KISAN, Jal Jeevan, MGNREGA and more
            </p>
          </div>
          <div className="hidden md:block">
            <Award className="w-16 h-16 text-white opacity-80" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statusTypes.slice(1).map(status => {
          const count = schemes.filter(s => s.status === status).length;
          return (
            <div key={status} className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
              <div className="flex items-center space-x-2">
                {getStatusIcon(status as Scheme['status'])}
                <span className="text-2xl font-bold text-gray-800">{count}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </p>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
              >
                {statusTypes.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? 'All Schemes' : status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            Showing {filteredSchemes.length} of {schemes.length} schemes
          </div>
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map((scheme) => (
          <div
            key={scheme.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-200"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800 pr-2">{scheme.name}</h3>
              <div className="flex items-center space-x-1">
                {getStatusIcon(scheme.status)}
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(scheme.status)}`}>
                  {scheme.status.replace('_', ' ')}
                </span>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{scheme.description}</p>

            <div className="space-y-3 mb-6">
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Eligibility</label>
                <p className="text-sm text-gray-700 mt-1">{scheme.eligibility}</p>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Benefits</label>
                <p className="text-sm text-gray-700 mt-1">{scheme.benefits}</p>
              </div>
              {scheme.deadline && (
                <div className="flex items-center space-x-2 text-red-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">Deadline: {scheme.deadline}</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              {getActionButton(scheme)}
              <button
                onClick={() => setSelectedScheme(scheme)}
                className="w-full flex items-center justify-center space-x-2 text-purple-600 hover:text-purple-700 transition-colors duration-200"
              >
                <span className="text-sm">View Details</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="text-center py-12">
          <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No schemes found</p>
          <p className="text-gray-400">Try adjusting your filters</p>
        </div>
      )}

      {/* Selected Scheme Modal */}
      {selectedScheme && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">{selectedScheme.name}</h2>
                <button
                  onClick={() => setSelectedScheme(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Description</label>
                  <p className="text-gray-800 mt-1">{selectedScheme.description}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Eligibility Criteria</label>
                  <p className="text-gray-800 mt-1">{selectedScheme.eligibility}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Benefits</label>
                  <p className="text-gray-800 mt-1">{selectedScheme.benefits}</p>
                </div>
                {selectedScheme.deadline && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Application Deadline</label>
                    <p className="text-red-600 font-medium mt-1">{selectedScheme.deadline}</p>
                  </div>
                )}
              </div>
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                {getActionButton(selectedScheme)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}