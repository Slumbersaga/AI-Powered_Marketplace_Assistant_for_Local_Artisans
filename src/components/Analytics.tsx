import React, { useState } from 'react';
import { BarChart3, Users, Eye, ShoppingBag, Star, TrendingUp, Calendar, MapPin } from 'lucide-react';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const performanceMetrics = [
    {
      title: 'Total Revenue',
      value: '₹1,24,680',
      change: '+23%',
      trend: 'up',
      icon: ShoppingBag,
      color: 'green'
    },
    {
      title: 'Profile Views',
      value: '15,247',
      change: '+18%',
      trend: 'up',
      icon: Eye,
      color: 'blue'
    },
    {
      title: 'New Followers',
      value: '847',
      change: '+45%',
      trend: 'up',
      icon: Users,
      color: 'purple'
    },
    {
      title: 'Avg. Rating',
      value: '4.8/5',
      change: '+0.3',
      trend: 'up',
      icon: Star,
      color: 'yellow'
    }
  ];

  const productPerformance = [
    {
      name: 'Hand-painted Ceramic Vase',
      sales: 28,
      revenue: '₹33,600',
      views: 1247,
      conversion: '2.2%',
      image: 'https://images.pexels.com/photos/1476649/pexels-photo-1476649.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      name: 'Traditional Silk Scarf',
      sales: 35,
      revenue: '₹29,750',
      views: 1567,
      conversion: '2.1%',
      image: 'https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      name: 'Handwoven Bamboo Basket',
      sales: 42,
      revenue: '₹18,900',
      views: 987,
      conversion: '4.3%',
      image: 'https://images.pexels.com/photos/4046718/pexels-photo-4046718.jpeg?auto=compress&cs=tinysrgb&w=100'
    },
    {
      name: 'Embroidered Table Runner',
      sales: 15,
      revenue: '₹22,500',
      views: 456,
      conversion: '3.3%',
      image: 'https://images.pexels.com/photos/6956700/pexels-photo-6956700.jpeg?auto=compress&cs=tinysrgb&w=100'
    }
  ];

  const customerInsights = [
    {
      region: 'Mumbai, Maharashtra',
      customers: 234,
      revenue: '₹42,680',
      percentage: 35
    },
    {
      region: 'Delhi, NCR',
      customers: 189,
      revenue: '₹35,240',
      percentage: 28
    },
    {
      region: 'Bangalore, Karnataka',
      customers: 156,
      revenue: '₹28,450',
      percentage: 23
    },
    {
      region: 'International',
      customers: 94,
      revenue: '₹18,310',
      percentage: 14
    }
  ];

  const recentReviews = [
    {
      customer: 'Anita Sharma',
      rating: 5,
      review: 'Absolutely beautiful pottery! The craftsmanship is exceptional and you can feel the love put into each piece.',
      product: 'Ceramic Vase',
      date: '2 days ago'
    },
    {
      customer: 'David Wilson',
      rating: 5,
      review: 'Bought this as a gift and couldn\'t be happier. The traditional techniques are evident in every detail.',
      product: 'Silk Scarf',
      date: '4 days ago'
    },
    {
      customer: 'Priya Krishnan',
      rating: 4,
      rating: 4,
      review: 'Great quality and fast shipping. Will definitely order again!',
      product: 'Bamboo Basket',
      date: '1 week ago'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-green-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
              <p className="text-gray-600">Track your craft business performance</p>
            </div>
          </div>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500"
          >
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="quarter">This Quarter</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {performanceMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            green: 'bg-green-100 text-green-600 border-green-200',
            blue: 'bg-blue-100 text-blue-600 border-blue-200',
            purple: 'bg-purple-100 text-purple-600 border-purple-200',
            yellow: 'bg-yellow-100 text-yellow-600 border-yellow-200'
          };

          return (
            <div key={index} className={`bg-white rounded-2xl shadow-sm p-6 border ${colorClasses[metric.color].replace('text-', 'border-').split(' ')[2]}`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClasses[metric.color]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium text-green-600">{metric.change}</span>
                </div>
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
              <div className="text-sm text-gray-600">{metric.title}</div>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Revenue Trend</h3>
          <div className="space-y-4">
            {['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((week, index) => {
              const values = [25680, 31240, 28450, 39310];
              const maxValue = Math.max(...values);
              const percentage = (values[index] / maxValue) * 100;
              
              return (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-16 text-sm text-gray-600">{week}</div>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-teal-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  <div className="w-20 text-sm font-medium text-gray-900">₹{values[index].toLocaleString()}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Customer Demographics */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-6">
            <MapPin className="w-6 h-6 text-purple-600" />
            <h3 className="text-xl font-semibold text-gray-900">Customer Regions</h3>
          </div>
          <div className="space-y-4">
            {customerInsights.map((region, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">{region.region}</span>
                  <span className="text-sm text-gray-600">{region.customers} customers</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${region.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-semibold text-purple-600">{region.revenue}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Performance */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Product Performance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Product</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Sales</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Revenue</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Views</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {productPerformance.map((product, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-4">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700">{product.sales}</td>
                  <td className="py-4 px-4 font-semibold text-green-600">{product.revenue}</td>
                  <td className="py-4 px-4 text-gray-700">{product.views.toLocaleString()}</td>
                  <td className="py-4 px-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {product.conversion}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Reviews */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center space-x-2 mb-6">
          <Star className="w-6 h-6 text-yellow-500" />
          <h3 className="text-xl font-semibold text-gray-900">Recent Reviews</h3>
        </div>
        <div className="space-y-6">
          {recentReviews.map((review, index) => (
            <div key={index} className="border border-gray-200 rounded-xl p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-gray-900">{review.customer}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < review.rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">• {review.product}</span>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{review.date}</span>
              </div>
              <p className="text-gray-700 leading-relaxed">{review.review}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Analytics</h3>
        <div className="flex space-x-4">
          <button className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition-colors">
            Export PDF Report
          </button>
          <button className="border border-green-600 text-green-600 px-6 py-2 rounded-xl hover:bg-green-50 transition-colors">
            Export CSV Data
          </button>
          <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-xl hover:bg-gray-50 transition-colors">
            Share Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;