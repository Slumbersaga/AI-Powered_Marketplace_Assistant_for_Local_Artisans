import React, { useState } from 'react';
import { MessageSquare, Instagram, Facebook, Twitter, Calendar, Image, Hash, Zap, Copy } from 'lucide-react';

const SocialMediaTools = () => {
  const [selectedPlatform, setSelectedPlatform] = useState('instagram');
  const [postType, setPostType] = useState('product');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: Instagram, color: 'bg-pink-500' },
    { id: 'facebook', name: 'Facebook', icon: Facebook, color: 'bg-blue-600' },
    { id: 'twitter', name: 'Twitter', icon: Twitter, color: 'bg-blue-400' },
  ];

  const postTypes = [
    { id: 'product', name: 'Product Showcase', description: 'Highlight your latest creation' },
    { id: 'process', name: 'Behind the Scenes', description: 'Show your crafting process' },
    { id: 'story', name: 'Artisan Story', description: 'Share your journey and heritage' },
    { id: 'festival', name: 'Festival Special', description: 'Seasonal and festival content' },
    { id: 'tutorial', name: 'Mini Tutorial', description: 'Quick crafting tips' },
  ];

  const generateContent = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const content = {
        instagram: {
          product: `✨ Handcrafted with love, perfected with tradition ✨

Every curve, every pattern, every brushstroke tells a story of our rich cultural heritage. This beautiful ceramic piece took 3 days to create, using techniques passed down through 5 generations in our family.

🏺 Made with locally sourced clay
🎨 Hand-painted with natural pigments  
🌱 100% eco-friendly and sustainable
💝 Perfect for your home or as a meaningful gift

When you choose handmade, you're not just buying a product - you're preserving centuries-old traditions and supporting local artisan families.

#HandmadeCrafts #TraditionalArt #Pottery #SustainableLiving #ArtisanMade #CulturalHeritage #HandcraftedWithLove #SupportLocal #MadeInIndia #EcoFriendly`,
          
          process: `Behind every masterpiece is hours of dedication 👐

Swipe to see the magic unfold! From raw clay to finished art - this is the journey every piece takes in our workshop.

🌅 5:30 AM - Preparing the clay
🎯 Morning - Shaping on the potter's wheel  
🎨 Afternoon - Hand-painting intricate designs
🔥 Evening - Firing in our traditional kiln

Each step requires patience, skill, and love. This is not just pottery - it's meditation, it's heritage, it's our life's work.

What amazes you most about the traditional pottery process?

#PotteryProcess #BehindTheScenes #TraditionalCrafts #HandmadeJourney #ArtisanLife #CraftingSkills`,
          
          story: `My grandmother's hands taught mine the language of clay 👵✨

I'm Priya, a 3rd generation potter from rural Maharashtra. Every morning, I wake up to the same view my grandmother did - rolling hills and the smell of wet earth after the monsoon.

Our family has been creating pottery for over 80 years. What started as necessity during British rule became our passion, our identity, our gift to the world.

Today, I'm proud to bridge tradition with modernity, creating pieces that honor our ancestors while serving contemporary needs.

When you buy from us, you become part of our story, our legacy.

🏡 3rd generation artisan
🎯 80+ years of family tradition
🌍 Shipping worldwide with love
💝 Each piece comes with our family's blessings

#ArtisanStory #FamilyTradition #GenerationalWisdom #WomenInCrafts #RuralIndia #CulturalPreservation`
        },
        facebook: {
          product: `Friends, I'm excited to share my latest creation with you! 

This handcrafted ceramic vase represents everything I love about traditional pottery - the connection to earth, the patience of creation, and the joy of making something beautiful with your own hands.

🎨 Created using 500-year-old techniques
🌿 Made from locally sourced, natural materials
⏰ 3 days of careful crafting
💚 Perfect for eco-conscious homes

Every piece I create carries the love and traditions of my ancestors. When you bring this into your home, you're not just decorating - you're celebrating cultural heritage and supporting sustainable, local craftsmanship.

I'd love to hear your thoughts! Have you ever tried pottery or other traditional crafts?

#TraditionalPottery #Handmade #LocalArtisan #SustainableCrafts #HomeDecor`,
          
          process: `Have you ever wondered how traditional pottery comes to life?

Let me take you on a journey through our time-honored process:

Day 1: Preparing the Clay
We start with clay from our local riverbank, kneading it by hand until it reaches the perfect consistency. This alone takes 2-3 hours!

Day 2: Shaping and Forming  
On the potter's wheel, magic happens. Years of practice guide my hands as the clay transforms into the envisioned form.

Day 3: Painting and Firing
Hand-painted designs using natural pigments, then into our traditional kiln for the final transformation.

Every step connects us to generations of artisans before us. This isn't just manufacturing - it's cultural preservation in action.

What questions do you have about traditional pottery? I love sharing our craft!

#CraftingProcess #TraditionalMethods #PotteryLife #ArtisanSkills`
        },
        twitter: {
          product: `New creation alert! 🏺✨

This ceramic beauty took 3 days to craft using techniques my grandmother taught me. Every handmade piece preserves our cultural heritage while bringing unique beauty to your space.

#HandmadeCrafts #TraditionalArt #SupportLocal #ArtisanMade`,
          
          process: `Clay transformation in progress! 👐

From riverbank earth → potter's wheel → hand-painted beauty → kiln fired perfection

The ancient art of pottery connects us to 5000+ years of human creativity. Every piece tells a story.

#BehindTheScenes #TraditionalCrafts #PotteryProcess`,
          
          story: `3rd generation potter here! 👋

My hands learned the language of clay from my grandmother. 80+ years of family tradition lives in every piece I create. When you choose handmade, you preserve cultural heritage.

#ArtisanStory #WomenInCrafts #Pottery #GenerationalWisdom`
        }
      };

      const platformContent = content[selectedPlatform];
      setGeneratedContent(platformContent[postType] || platformContent.product);
      setIsGenerating(false);
    }, 2000);
  };

  const scheduledPosts = [
    {
      platform: 'Instagram',
      content: 'New ceramic collection launch...',
      date: 'Tomorrow, 10:00 AM',
      type: 'Product',
      status: 'Scheduled'
    },
    {
      platform: 'Facebook',
      content: 'Behind the scenes pottery process...',
      date: 'Dec 28, 3:00 PM',
      type: 'Process',
      status: 'Draft'
    },
    {
      platform: 'Twitter',
      content: 'Festival season pottery specials...',
      date: 'Dec 30, 9:00 AM',
      type: 'Festival',
      status: 'Scheduled'
    }
  ];

  const contentCalendar = [
    { date: 'Dec 26', content: 'Product Showcase', platform: 'Instagram', type: 'Post' },
    { date: 'Dec 27', content: 'Artisan Story', platform: 'Facebook', type: 'Story' },
    { date: 'Dec 28', content: 'Process Video', platform: 'Instagram', type: 'Reel' },
    { date: 'Dec 29', content: 'Customer Review', platform: 'Twitter', type: 'Thread' },
    { date: 'Dec 30', content: 'Year-end Special', platform: 'All Platforms', type: 'Campaign' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-pink-100">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Social Media Tools</h2>
            <p className="text-gray-600">Create engaging content that tells your craft story</p>
          </div>
        </div>
      </div>

      {/* Content Generator */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">AI Content Generator</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Platform Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Select Platform</label>
            <div className="space-y-2">
              {platforms.map((platform) => {
                const Icon = platform.icon;
                return (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-xl border transition-all ${
                      selectedPlatform === platform.id
                        ? 'border-pink-500 bg-pink-50'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <div className={`w-8 h-8 ${platform.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-900">{platform.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Post Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Content Type</label>
            <div className="space-y-2">
              {postTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setPostType(type.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    postType === type.id
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="font-medium text-gray-900">{type.name}</div>
                  <div className="text-sm text-gray-600">{type.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={generateContent}
          disabled={isGenerating}
          className="mb-6 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all duration-200 disabled:opacity-50 flex items-center space-x-2"
        >
          <Zap className="w-5 h-5" />
          <span>{isGenerating ? 'Generating Content...' : 'Generate AI Content'}</span>
        </button>

        {/* Generated Content */}
        {generatedContent && (
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-gray-900">Generated Content</h4>
              <button 
                onClick={() => navigator.clipboard.writeText(generatedContent)}
                className="flex items-center space-x-1 text-pink-600 hover:text-pink-700 transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span className="text-sm">Copy</span>
              </button>
            </div>
            <div className="bg-white rounded-lg p-4 border border-pink-200">
              <pre className="text-gray-800 whitespace-pre-wrap font-sans text-sm leading-relaxed">
                {generatedContent}
              </pre>
            </div>
            <div className="mt-4 flex space-x-3">
              <button className="bg-pink-600 text-white px-4 py-2 rounded-lg hover:bg-pink-700 transition-colors text-sm">
                Post Now
              </button>
              <button className="border border-pink-600 text-pink-600 px-4 py-2 rounded-lg hover:bg-pink-50 transition-colors text-sm">
                Schedule Post
              </button>
              <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors text-sm">
                Save Draft
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Content Calendar & Scheduled Posts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Content Calendar */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Calendar className="w-6 h-6 text-blue-600" />
            <h3 className="text-xl font-semibold text-gray-900">Content Calendar</h3>
          </div>
          <div className="space-y-3">
            {contentCalendar.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-medium text-gray-900">{item.content}</div>
                  <div className="text-sm text-gray-600">{item.platform} • {item.type}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">{item.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scheduled Posts */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Scheduled Posts</h3>
          <div className="space-y-4">
            {scheduledPosts.map((post, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{post.platform}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.status === 'Scheduled' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {post.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{post.content}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{post.date}</span>
                  <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                    {post.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hashtag Suggestions */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <div className="flex items-center space-x-2 mb-6">
          <Hash className="w-6 h-6 text-green-600" />
          <h3 className="text-xl font-semibold text-gray-900">Trending Hashtags</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">General Craft</h4>
            <div className="flex flex-wrap gap-2">
              {['#HandmadeCrafts', '#ArtisanMade', '#TraditionalArt', '#CulturalHeritage', '#SupportLocal', '#HandcraftedWithLove'].map((tag, index) => (
                <span key={index} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-green-200 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Pottery Specific</h4>
            <div className="flex flex-wrap gap-2">
              {['#Pottery', '#Ceramics', '#ClayArt', '#PottersWheel', '#Handthrown', '#FiredWithLove'].map((tag, index) => (
                <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-blue-200 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Trending Now</h4>
            <div className="flex flex-wrap gap-2">
              {['#SustainableLiving', '#EcoFriendly', '#SlowLiving', '#MindfulConsumption', '#ZeroWaste', '#GreenLiving'].map((tag, index) => (
                <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm cursor-pointer hover:bg-purple-200 transition-colors">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaTools;