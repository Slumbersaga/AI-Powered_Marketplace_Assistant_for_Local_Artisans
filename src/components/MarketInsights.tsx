import React, { useState } from 'react';
import { TrendingUp, Target, Globe, Users, Calendar, ArrowUp, ArrowDown, Minus } from 'lucide-react';

const MarketInsights = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('month');

  const trendingCategories = [
    { name: 'Sustainable Crafts', growth: '+45%', trend: 'up', searches: '12.4K', demand: 'High' },
    { name: 'Home Decor', growth: '+32%', trend: 'up', searches: '8.7K', demand: 'High' },
    { name: 'Handmade Jewelry', growth: '+28%', trend: 'up', searches: '15.2K', demand: 'Very High' },
    { name: 'Traditional Textiles', growth: '+18%', trend: 'up', searches: '6.8K', demand: 'Medium' },
    { name: 'Pottery & Ceramics', growth: '-5%', trend: 'down', searches: '4.2K', demand: 'Medium' },
    { name: 'Wooden Crafts', growth: '0%', trend: 'stable', searches: '3.9K', demand: 'Low' },
  ];

  const marketOpportunities = [
    {
      title: 'Festival Season Demand',
      description: 'Diwali and wedding season approaching - 300% increase in traditional craft searches',
      impact: 'High',
      timeframe: 'Next 2 months',
      action: 'Stock up on festive items',
      icon: Calendar
    },
    {
      title: 'Eco-Conscious Buyers',
      description: 'Growing trend of sustainable and eco-friendly products among urban millennials',
      impact: 'Medium',
      timeframe: 'Ongoing',
      action: 'Highlight sustainability',
      icon: Globe
    },
    {
      title: 'International Market',
      description: 'European markets showing 60% increase in Indian handicraft imports',
      impact: 'High',
      timeframe: 'Next 6 months',
      action: 'Consider export options',
      icon: Users
    },
    {
      title: 'Corporate Gifting',
      description: 'Companies preferring handmade gifts for employees and clients',
      impact: 'Medium',
      timeframe: 'Year-end season',
      action: 'Create corporate packages',
      icon: Target
    }
  ];

  const demographicInsights = [
    {
      segment: 'Urban Millennials (25-35)',
      percentage: 42,
      interest: ['Sustainable', 'Authentic', 'Instagram-worthy'],
      spending: '₹2,500-₹8,000',
      growth: '+25%'
    },
    {
      segment: 'NRI & International (30-50)',
      percentage: 28,
      interest: ['Cultural connection', 'Premium quality', 'Gifting'],
      spending: '₹5,000-₹15,000',
      growth: '+38%'
    },
    {
      segment: 'Traditional Collectors (40+)',
      percentage: 20,
      interest: ['Authenticity', 'Heritage value', 'Investment pieces'],
      spending: '₹3,000-₹12,000',
      growth: '+12%'
    },
    {
      segment: 'Corporate Buyers',
      percentage: 10,
      interest: ['Bulk orders', 'Customization', 'CSR alignment'],
      spending: '₹10,000-₹50,000',
      growth: '+55%'
    }
  ];

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <ArrowUp className="w-4 h-4 text-green-600" />;
    if (trend === 'down') return <ArrowDown className="w-4 h-4 text-red-600" />;
    return <Minus className="w-4 h-4 text-gray-600" />;
  };

  const getTrendColor = (trend) => {
    if (trend === 'up') return 'text-green-600 bg-green-100';
    if (trend === 'down') return 'text-red-600 bg-red-100';
    return 'text-gray-600 bg-gray-100';
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-blue-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Market Insights</h2>
              <p className="text-gray-600">AI-powered analysis of craft market trends and opportunities</p>
            </div>
          </div>
          <select
            value={selectedTimeframe}
            onChange={(e) => setSelectedTimeframe(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Trending Categories */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Trending Categories</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Growth</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Searches</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Demand</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Trend</th>
              </tr>
            </thead>
            <tbody>
              {trendingCategories.map((category, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4 font-medium text-gray-900">{category.name}</td>
                  <td className={`py-4 px-4 font-semibold ${
                    category.trend === 'up' ? 'text-green-600' : 
                    category.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {category.growth}
                  </td>
                  <td className="py-4 px-4 text-gray-700">{category.searches}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      category.demand === 'Very High' ? 'bg-red-100 text-red-700' :
                      category.demand === 'High' ? 'bg-orange-100 text-orange-700' :
                      category.demand === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {category.demand}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full ${getTrendColor(category.trend)}`}>
                      {getTrendIcon(category.trend)}
                      <span className="text-sm font-medium capitalize">{category.trend}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Market Opportunities */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Market Opportunities</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {marketOpportunities.map((opportunity, index) => {
            const Icon = opportunity.icon;
            return (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-blue-300 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    opportunity.impact === 'High' ? 'bg-red-100' : 'bg-blue-100'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      opportunity.impact === 'High' ? 'text-red-600' : 'text-blue-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{opportunity.title}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        opportunity.impact === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {opportunity.impact} Impact
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{opportunity.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{opportunity.timeframe}</span>
                      <button className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                        {opportunity.action} →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Demographic Insights */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Customer Demographics</h3>
        <div className="space-y-6">
          {demographicInsights.map((segment, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold text-gray-900">{segment.segment}</h4>
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-600">Growth: {segment.growth}</span>
                  <span className="text-2xl font-bold text-blue-600">{segment.percentage}%</span>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${segment.percentage}%` }}
                ></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-sm font-medium text-gray-700">Interests:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {segment.interest.map((interest, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-700">Avg. Spending:</span>
                  <div className="text-lg font-semibold text-green-600 mt-1">{segment.spending}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Seasonal Trends */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Seasonal Trends</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-orange-50 rounded-xl border border-orange-200">
            <div className="text-3xl mb-2">🪔</div>
            <h4 className="font-semibold text-gray-900 mb-2">Festival Season</h4>
            <p className="text-sm text-gray-600 mb-2">Oct - Nov</p>
            <span className="text-lg font-bold text-orange-600">+250% sales</span>
          </div>
          
          <div className="text-center p-6 bg-pink-50 rounded-xl border border-pink-200">
            <div className="text-3xl mb-2">💝</div>
            <h4 className="font-semibold text-gray-900 mb-2">Wedding Season</h4>
            <p className="text-sm text-gray-600 mb-2">Dec - Feb</p>
            <span className="text-lg font-bold text-pink-600">+180% sales</span>
          </div>
          
          <div className="text-center p-6 bg-green-50 rounded-xl border border-green-200">
            <div className="text-3xl mb-2">🏠</div>
            <h4 className="font-semibold text-gray-900 mb-2">Home Decor</h4>
            <p className="text-sm text-gray-600 mb-2">Mar - May</p>
            <span className="text-lg font-bold text-green-600">+120% sales</span>
          </div>
          
          <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
            <div className="text-3xl mb-2">🎁</div>
            <h4 className="font-semibold text-gray-900 mb-2">Gifting Season</h4>
            <p className="text-sm text-gray-600 mb-2">Jul - Aug</p>
            <span className="text-lg font-bold text-blue-600">+90% sales</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketInsights;