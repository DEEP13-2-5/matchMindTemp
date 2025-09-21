import React, { useState } from 'react';
import { Map, MapPin, Layers, Filter, Search, Maximize2 } from 'lucide-react';
import type { Asset } from '../types';

interface AssetsProps {
  assets: Asset[];
}

export default function Assets({ assets }: AssetsProps) {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const assetTypes = ['all', 'forest', 'agricultural', 'residential', 'water_body', 'other'];
  
  const filteredAssets = assets.filter(asset => {
    const matchesFilter = filterType === 'all' || asset.type === filterType;
    const matchesSearch = asset.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         asset.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getAssetTypeColor = (type: string) => {
    switch (type) {
      case 'forest':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'agricultural':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'residential':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'water_body':
        return 'bg-cyan-100 text-cyan-800 border-cyan-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Asset Mapping Visualization</h1>
            <p className="text-gray-600">Interactive WebGIS view of your FRA assets and land holdings</p>
          </div>
          <div className="hidden md:block">
            <Map className="w-12 h-12 text-green-600" />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search assets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
              >
                {assetTypes.map(type => (
                  <option key={type} value={type}>
                    {type === 'all' ? 'All Types' : type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button 
            onClick={() => alert('Layer options feature coming soon! This will allow you to toggle different map layers like satellite view, terrain, and administrative boundaries.')}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
          >
            <Layers className="w-4 h-4 mr-2" />
            Layer Options
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Placeholder */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Interactive Map</h2>
              <button 
                onClick={() => alert('Fullscreen map view coming soon! This will open the map in a larger view with enhanced controls.')}
                className="p-2 text-gray-400 hover:text-green-600 transition-colors duration-200"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
            
            {/* Map Placeholder - In a real app, this would be replaced with a proper mapping library */}
            <div className="relative bg-gradient-to-br from-green-100 to-blue-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <p className="text-lg font-medium text-gray-700 mb-2">WebGIS Map Integration</p>
                <p className="text-gray-500">Interactive map will be displayed here</p>
                <div className="mt-4 text-sm text-gray-400">
                  API Integration: Google Maps / OpenStreetMap / ArcGIS
                </div>
              </div>
              
              {/* Sample map markers */}
              <div className="absolute inset-0">
                {filteredAssets.slice(0, 5).map((asset, index) => (
                  <div
                    key={asset.id}
                    className={`absolute w-4 h-4 bg-green-600 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-125 transition-transform duration-200`}
                    style={{
                      left: `${20 + index * 15}%`,
                      top: `${30 + index * 10}%`
                    }}
                    onClick={() => setSelectedAsset(asset)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Asset List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800">Asset List</h2>
            <p className="text-sm text-gray-600">
              {filteredAssets.length} of {assets.length} assets
            </p>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {filteredAssets.length === 0 ? (
              <div className="p-8 text-center">
                <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No assets found</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {filteredAssets.map((asset) => (
                  <div
                    key={asset.id}
                    className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors duration-200 ${
                      selectedAsset?.id === asset.id ? 'bg-green-50 border-l-4 border-green-500' : ''
                    }`}
                    onClick={() => setSelectedAsset(asset)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium text-gray-800 truncate">{asset.location}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${getAssetTypeColor(asset.type)}`}>
                        {asset.type.replace('_', ' ')}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600">Area: {asset.area}</p>
                      <p className="text-sm text-gray-600">Status: {asset.status}</p>
                      <p className="text-xs text-gray-500">
                        Coords: {asset.coordinates[0].toFixed(6)}, {asset.coordinates[1].toFixed(6)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Selected Asset Details */}
      {selectedAsset && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Asset Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <label className="text-sm font-medium text-gray-600">Location</label>
              <p className="text-gray-800 font-medium">{selectedAsset.location}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Type</label>
              <p className="text-gray-800 font-medium">{selectedAsset.type.replace('_', ' ')}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Area</label>
              <p className="text-gray-800 font-medium">{selectedAsset.area}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-600">Status</label>
              <p className="text-gray-800 font-medium">{selectedAsset.status}</p>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-600">Coordinates</label>
              <p className="text-gray-800 font-medium">
                {selectedAsset.coordinates[0].toFixed(6)}, {selectedAsset.coordinates[1].toFixed(6)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}