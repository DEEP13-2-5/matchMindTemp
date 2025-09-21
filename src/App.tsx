import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Documents from './components/Documents';
import Assets from './components/Assets';
import Schemes from './components/Schemes';
import Profile from './components/Profile';
import GenAI from './components/GenAI';
import { useData } from './hooks/useData';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const {
    documents,
    setDocuments,
    schemes,
    assets,
    notifications,
    profile,
    setProfile
  } = useData();

  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleDocumentsChange = (newDocuments: typeof documents) => {
    setDocuments(newDocuments);
    setProfile({
      ...profile,
      documents: newDocuments
    });
  };

  const handleApplyScheme = (schemeId: string) => {
    const scheme = schemes.find(s => s.id === schemeId);
    alert(`Applying for: ${scheme?.name}\n\nThis will redirect to the official government portal for application submission. Please keep your documents ready.`);
  };

  const handleTrackApplication = (schemeId: string) => {
    const scheme = schemes.find(s => s.id === schemeId);
    alert(`Tracking application for: ${scheme?.name}\n\nApplication Status: In Progress\nSubmitted: Jan 15, 2024\nExpected Decision: Feb 15, 2024`);
  };

  const handleViewBenefits = (schemeId: string) => {
    const scheme = schemes.find(s => s.id === schemeId);
    alert(`Benefits for: ${scheme?.name}\n\n${scheme?.benefits}\n\nNext payment date: March 1, 2024\nTotal received: ₹4,000`);
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard documents={documents} schemes={schemes} notifications={notifications} onTabChange={setActiveTab} />;
      case 'documents':
        return <Documents documents={documents} onDocumentsChange={handleDocumentsChange} />;
      case 'assets':
        return <Assets assets={assets} />;
      case 'schemes':
        return <Schemes schemes={schemes} onApplyScheme={handleApplyScheme} onTrackApplication={handleTrackApplication} onViewBenefits={handleViewBenefits} />;
      case 'genai':
        return <GenAI documents={documents} schemes={schemes} />;
      case 'profile':
        return <Profile profile={profile} schemes={schemes} assets={assets} onProfileUpdate={setProfile} />;
      default:
        return <Dashboard documents={documents} schemes={schemes} notifications={notifications} onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        notifications={unreadNotifications}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveComponent()}
      </main>
    </div>
  );
}

export default App;