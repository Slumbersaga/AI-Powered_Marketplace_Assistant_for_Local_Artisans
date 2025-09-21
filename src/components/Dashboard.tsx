import React from 'react';
import { TrendingUp, Users, ShoppingBag, Eye, Star, MessageCircle, Camera, Zap } from 'lucide-react';

const Dashboard = () => {
  const recentActivities = [
    { id: 1, type: 'sale', message: 'New order for Hand-woven Silk Saree', time: '2 hours ago', amount: '₹2,850' },
    { id: 2, type: 'story', message: 'Your craft story reached 450+ people', time: '5 hours ago', engagement: '92%' },
    { id: 3, type: 'inquiry', message: 'Customer inquiry about pottery techniques', time: '8 hours ago', priority: 'high' },
    { id: 4, type: 'feature', message: 'Product featured in "Traditional Crafts" collection', time: '1 day ago', views: '1.2K' },
  ];

  const recommendations = [
    {
      title: 'Optimize Your Product Photos',
      description: 'AI suggests better lighting and angles for your pottery collection',
      priority: 'high',
      icon: Camera,
      action: 'View Tips'
    },
    {
      title: 'Trending Keywords',
      description: 'Include "sustainable", "handcrafted", "heritage" in your descriptions',
      priority: 'medium',
      icon: TrendingUp,
      action: 'Update Now'
    },
    {
      title: 'Story Enhancement',
      description: 'Add more details about your family craft tradition',
      priority: 'medium',
      icon: MessageCircle,
      action: 'Enhance'
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, Priya!</h2>
            <p className="text-orange-100 text-lg">Your traditional pottery is inspiring customers worldwide</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">₹24,680</div>
            <div className="text-orange-100">This month's earnings</div>
            <div className="text-sm text-orange-200">+23% from last month</div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-blue-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">+12%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">3,247</div>
          <div className="text-sm text-gray-600">Profile Views</div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-purple-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">+8%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">847</div>
          <div className="text-sm text-gray-600">Followers</div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-green-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">+15%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">42</div>
          <div className="text-sm text-gray-600">Orders</div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-yellow-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <span className="text-xs font-medium text-green-600 bg-green-100 px-2 py-1 rounded-full">+0.2</span>
          </div>
          <div className="text-2xl font-bold text-gray-900 mb-1">4.8</div>
          <div className="text-sm text-gray-600">Avg Rating</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Recent Activities</h3>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                <div className={`w-3 h-3 rounded-full mt-2 ${
                  activity.type === 'sale' ? 'bg-green-500' :
                  activity.type === 'story' ? 'bg-blue-500' :
                  activity.type === 'inquiry' ? 'bg-orange-500' :
                  'bg-purple-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{activity.message}</p>
                  <p className="text-sm text-gray-600 mt-1">{activity.time}</p>
                  {activity.amount && (
                    <span className="inline-block bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full mt-2">
                      {activity.amount}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="w-6 h-6 text-orange-500" />
            <h3 className="text-xl font-semibold text-gray-900">AI Recommendations</h3>
          </div>
          <div className="space-y-4">
            {recommendations.map((rec, index) => {
              const Icon = rec.icon;
              return (
                <div key={index} className="border border-gray-200 rounded-xl p-4 hover:border-orange-300 transition-colors">
                  <div className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      rec.priority === 'high' ? 'bg-red-100' : 'bg-orange-100'
                    }`}>
                      <Icon className={`w-5 h-5 ${
                        rec.priority === 'high' ? 'text-red-600' : 'text-orange-600'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">{rec.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{rec.description}</p>
                      <button className="text-sm font-medium text-orange-600 hover:text-orange-700 transition-colors">
                        {rec.action} →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;