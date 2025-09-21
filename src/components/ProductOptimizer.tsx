import React, { useState } from 'react';
import { Palette, Camera, Tag, TrendingUp, Eye, Star, Upload, Zap } from 'lucide-react';

const ProductOptimizer = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [optimizationResults, setOptimizationResults] = useState(null);

  const products = [
    {
      id: 1,
      name: "Hand-painted Ceramic Vase",
      currentTitle: "Blue Ceramic Vase",
      currentPrice: 1200,
      currentDescription: "A blue vase made from ceramic.",
      image: "https://images.pexels.com/photos/1476649/pexels-photo-1476649.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Home Decor",
      views: 234,
      rating: 4.2
    },
    {
      id: 2,
      name: "Traditional Silk Scarf",
      currentTitle: "Silk Scarf",
      currentPrice: 850,
      currentDescription: "A scarf made from silk.",
      image: "https://images.pexels.com/photos/7679720/pexels-photo-7679720.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Fashion",
      views: 187,
      rating: 4.6
    },
    {
      id: 3,
      name: "Handwoven Bamboo Basket",
      currentTitle: "Bamboo Basket",
      currentPrice: 450,
      currentDescription: "A basket made from bamboo.",
      image: "https://images.pexels.com/photos/4046718/pexels-photo-4046718.jpeg?auto=compress&cs=tinysrgb&w=400",
      category: "Storage",
      views: 156,
      rating: 4.0
    }
  ];

  const handleOptimize = (product) => {
    setSelectedProduct(product);
    
    // Simulate AI optimization
    setTimeout(() => {
      setOptimizationResults({
        optimizedTitle: `Handcrafted ${product.name} - Traditional Artisan Made | Heritage Collection`,
        optimizedDescription: `Experience the beauty of traditional craftsmanship with this exquisite ${product.name.toLowerCase()}. Each piece is meticulously handcrafted by skilled artisans using time-honored techniques passed down through generations.

🎨 **Authentic Craftsmanship**: Created with traditional methods and premium materials
🌿 **Sustainable & Eco-friendly**: Made with natural, environmentally conscious materials  
✨ **Unique Design**: No two pieces are exactly alike - you own a one-of-a-kind treasure
🏆 **Heritage Quality**: Represents centuries of cultural artisan tradition
📦 **Carefully Packaged**: Ships with protective packaging and authenticity certificate

Perfect for:
• Home decoration enthusiasts
• Collectors of traditional crafts  
• Gift-givers seeking meaningful presents
• Supporters of local artisan communities

Dimensions: [Product specific measurements]
Care Instructions: [Specific care guidance]
Origin: Handmade in [Location] by local artisans

**Support Local Artisans** - Your purchase directly supports traditional craftspeople and helps preserve cultural heritage for future generations.`,
        priceRecommendation: Math.round(product.currentPrice * 1.3),
        tags: [
          "handmade", "traditional", "artisan-made", "heritage", "sustainable", 
          "eco-friendly", "authentic", "cultural", "handcrafted", "unique"
        ],
        seoKeywords: [
          "traditional handmade", "artisan crafted", "cultural heritage", 
          "sustainable crafts", "authentic handmade", "local artisan"
        ],
        improvements: [
          {
            type: "title",
            current: product.currentTitle,
            optimized: `Handcrafted ${product.name} - Traditional Artisan Made | Heritage Collection`,
            impact: "+65% search visibility"
          },
          {
            type: "description", 
            current: "Basic description",
            optimized: "Rich storytelling with cultural context",
            impact: "+40% conversion rate"
          },
          {
            type: "pricing",
            current: `₹${product.currentPrice}`,
            optimized: `₹${Math.round(product.currentPrice * 1.3)}`,
            impact: "+30% profit margin"
          },
          {
            type: "keywords",
            current: "Basic keywords",
            optimized: "SEO-optimized cultural keywords",
            impact: "+85% discoverability"
          }
        ]
      });
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-orange-100">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
            <Palette className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Product Optimizer</h2>
            <p className="text-gray-600">AI-powered optimization to maximize your product appeal</p>
          </div>
        </div>
      </div>

      {/* Product List */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">{product.currentTitle}</h4>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.currentDescription}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-orange-600">₹{product.currentPrice}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm text-gray-600">{product.rating}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{product.views} views</span>
                  </div>
                  <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs">
                    {product.category}
                  </span>
                </div>
                <button
                  onClick={() => handleOptimize(product)}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>Optimize with AI</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optimization Results */}
      {optimizationResults && selectedProduct && (
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center space-x-3 mb-6">
            <TrendingUp className="w-6 h-6 text-green-600" />
            <h3 className="text-xl font-semibold text-gray-900">Optimization Results</h3>
          </div>

          {/* Improvements Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {optimizationResults.improvements.map((improvement, index) => (
              <div key={index} className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                <div className="text-sm font-medium text-green-800 mb-1">{improvement.type.charAt(0).toUpperCase() + improvement.type.slice(1)}</div>
                <div className="text-xs text-green-600">{improvement.impact}</div>
              </div>
            ))}
          </div>

          {/* Optimized Content */}
          <div className="space-y-6">
            {/* Title */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Optimized Title</h4>
              <div className="bg-white rounded-lg p-4 border-l-4 border-orange-500">
                <p className="text-gray-800 font-medium">{optimizationResults.optimizedTitle}</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Optimized Description</h4>
              <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
                <p className="text-gray-800 whitespace-pre-line leading-relaxed">{optimizationResults.optimizedDescription}</p>
              </div>
            </div>

            {/* Tags and Keywords */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3">Recommended Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {optimizationResults.tags.map((tag, index) => (
                    <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="font-semibold text-gray-900 mb-3">SEO Keywords</h4>
                <div className="flex flex-wrap gap-2">
                  {optimizationResults.seoKeywords.map((keyword, index) => (
                    <span key={index} className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Recommendation */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
              <h4 className="font-semibold text-gray-900 mb-3">Pricing Recommendation</h4>
              <div className="flex items-center space-x-4">
                <div>
                  <span className="text-sm text-gray-600">Current Price</span>
                  <div className="text-lg font-semibold text-gray-900">₹{selectedProduct.currentPrice}</div>
                </div>
                <div className="text-2xl text-gray-400">→</div>
                <div>
                  <span className="text-sm text-green-600">Recommended Price</span>
                  <div className="text-lg font-semibold text-green-700">₹{optimizationResults.priceRecommendation}</div>
                </div>
                <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  +{Math.round(((optimizationResults.priceRecommendation - selectedProduct.currentPrice) / selectedProduct.currentPrice) * 100)}%
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
              <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-xl hover:from-orange-600 hover:to-red-600 transition-all duration-200">
                Apply All Changes
              </button>
              <button className="border border-orange-500 text-orange-600 px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors">
                Apply Selectively
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Save for Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photo Tips */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center space-x-3 mb-6">
          <Camera className="w-6 h-6 text-blue-600" />
          <h3 className="text-xl font-semibold text-gray-900">Photography Tips</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-blue-50 rounded-xl">
            <div className="w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <Camera className="w-6 h-6 text-blue-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Natural Lighting</h4>
            <p className="text-sm text-gray-600">Use soft, natural light near a window for the best product photos</p>
          </div>
          <div className="text-center p-6 bg-green-50 rounded-xl">
            <div className="w-12 h-12 bg-green-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <Eye className="w-6 h-6 text-green-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Multiple Angles</h4>
            <p className="text-sm text-gray-600">Show your craft from different perspectives to highlight details</p>
          </div>
          <div className="text-center p-6 bg-purple-50 rounded-xl">
            <div className="w-12 h-12 bg-purple-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
              <Star className="w-6 h-6 text-purple-600" />
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Context Shots</h4>
            <p className="text-sm text-gray-600">Include photos showing your craft in use or in a beautiful setting</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductOptimizer;