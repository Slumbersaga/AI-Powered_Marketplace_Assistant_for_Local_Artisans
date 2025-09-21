import React, { useState } from 'react';
import { Palette, Users, TrendingUp, MessageSquare, BarChart3, Settings, Sparkles, Heart, Globe, Camera } from 'lucide-react';
import Dashboard from './components/Dashboard';
import StoryGenerator from './components/StoryGenerator';
import ProductOptimizer from './components/ProductOptimizer';
import MarketInsights from './components/MarketInsights';
import SocialMediaTools from './components/SocialMediaTools';
import Analytics from './components/Analytics';
import Profile from './components/Profile';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'story', label: 'Story Creator', icon: Sparkles },
    { id: 'products', label: 'Product Optimizer', icon: Palette },
    { id: 'insights', label: 'Market Insights', icon: TrendingUp },
    { id: 'social', label: 'Social Media', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: Users },
  ];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'story':
        return <StoryGenerator />;
      case 'products':
        return <ProductOptimizer />;
      case 'insights':
        return <MarketInsights />;
      case 'social':
        return <SocialMediaTools />;
      case 'analytics':
        return <Analytics />;
      case 'profile':
        return <Profile />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">ArtisanAI</h1>
                <p className="text-sm text-gray-600">Empowering Traditional Crafts</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Global Reach: 45K+ customers</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64">
            <nav className="bg-white rounded-2xl shadow-sm p-2">
              <div className="space-y-1">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${
                        activeTab === item.id
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg transform scale-105'
                          : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Quick Stats */}
            <div className="mt-6 bg-white rounded-2xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Products Listed</span>
                  <span className="font-semibold text-orange-600">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Monthly Views</span>
                  <span className="font-semibold text-green-600">1,247</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Sales This Month</span>
                  <span className="font-semibold text-blue-600">₹18,450</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Story Engagement</span>
                  <span className="font-semibold text-purple-600">89%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderActiveComponent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;