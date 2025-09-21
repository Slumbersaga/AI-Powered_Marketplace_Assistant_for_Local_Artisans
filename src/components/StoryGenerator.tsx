import React, { useState } from 'react';
import { Sparkles, BookOpen, Users, MapPin, Clock, Wand2 } from 'lucide-react';

const StoryGenerator = () => {
  const [craftType, setCraftType] = useState('');
  const [experience, setExperience] = useState('');
  const [location, setLocation] = useState('');
  const [tradition, setTradition] = useState('');
  const [generatedStory, setGeneratedStory] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const craftTypes = [
    'Pottery & Ceramics', 'Textile & Weaving', 'Jewelry Making', 'Wood Carving',
    'Metal Work', 'Leather Crafts', 'Embroidery', 'Painting', 'Stone Carving', 'Other'
  ];

  const generateStory = () => {
    setIsGenerating(true);
    
    // Simulate AI story generation
    setTimeout(() => {
      const stories = {
        'Pottery & Ceramics': `Born into a family of master potters in ${location}, my journey with clay began at the age of seven. For ${experience} years, I've been shaping stories from earth and fire, continuing a ${tradition}-generation tradition that flows through my veins like the river clay we gather each monsoon.

Each piece I create carries the whispers of ancient techniques passed down from my grandmother, who taught me that pottery is not just about shaping clay—it's about giving form to emotions, memories, and dreams. My hands know the feel of the wheel like a musician knows their instrument, and every vessel I craft tells a unique story of patience, dedication, and cultural heritage.

In our village, pottery is more than a craft; it's a celebration of life itself. The earthy aroma of wet clay, the meditative rhythm of the wheel, and the anticipation of opening the kiln—these are the moments that define my artisan journey. Through my work, I bridge the gap between ancient wisdom and contemporary needs, creating functional art that brings warmth and authenticity to modern homes.`,
        
        'Textile & Weaving': `The rhythm of the loom has been the soundtrack to my life for ${experience} years. In ${location}, where the art of weaving runs deep in our cultural roots, I learned from my mother and grandmother how each thread tells a story, how each pattern carries meaning, and how each fabric becomes a canvas for our heritage.

Our ${tradition}-generation family tradition of weaving isn't just about creating beautiful textiles—it's about preserving stories, celebrating festivals, and connecting communities. Every morning, I begin my day by preparing the threads, a ritual that connects me to countless generations of weavers who have walked this path before me.

From the vibrant colors inspired by our local festivals to the intricate patterns that represent our regional identity, each piece I weave is a tribute to our rich cultural tapestry. My loom doesn't just create fabric; it weaves together tradition and innovation, creating textiles that honor our past while embracing the future.`,
        
        'default': `My ${experience}-year journey as a craftsperson in ${location} has been one of passion, dedication, and cultural preservation. Carrying forward a ${tradition}-generation family tradition, I've learned that true craftsmanship goes beyond creating beautiful objects—it's about storytelling, community building, and keeping our cultural heritage alive.

Every day in my workshop is a celebration of tradition and creativity. The techniques passed down through generations blend seamlessly with contemporary design sensibilities, creating pieces that resonate with both traditional values and modern aesthetics. My craft is my voice, speaking to the world about the beauty of handmade excellence and the importance of supporting local artisan communities.

Through my work, I hope to inspire others to appreciate the value of handcrafted goods and to understand that behind every piece lies a story of dedication, skill, and cultural pride.`
      };

      const selectedStory = stories[craftType] || stories['default'];
      setGeneratedStory(selectedStory);
      setIsGenerating(false);
    }, 2000);
  };

  const storyPrompts = [
    {
      title: "Heritage Story",
      description: "Tell customers about your family's craft tradition",
      icon: Users,
      prompt: "Share how this craft has been passed down through generations"
    },
    {
      title: "Process Story",
      description: "Explain your unique creative process",
      icon: Clock,
      prompt: "Describe the steps and care that go into each piece"
    },
    {
      title: "Cultural Story",
      description: "Connect your craft to local culture and history",
      icon: MapPin,
      prompt: "Explain the cultural significance of your craft"
    },
    {
      title: "Personal Journey",
      description: "Share your personal story as an artisan",
      icon: BookOpen,
      prompt: "Tell about what inspired you to become a craftsperson"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm p-8 border border-purple-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">AI Story Generator</h2>
            <p className="text-gray-600">Create compelling narratives that connect with your customers</p>
          </div>
        </div>

        {/* Story Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Craft Type</label>
            <select
              value={craftType}
              onChange={(e) => setCraftType(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select your craft</option>
              {craftTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience</label>
            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select experience</option>
              <option value="5">5 years</option>
              <option value="10">10 years</option>
              <option value="15">15 years</option>
              <option value="20">20+ years</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Rajasthan, Kerala, Bengal"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Family Tradition (Generations)</label>
            <select
              value={tradition}
              onChange={(e) => setTradition(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
            >
              <option value="">Select generations</option>
              <option value="3">3 generations</option>
              <option value="4">4 generations</option>
              <option value="5">5+ generations</option>
              <option value="ancient">Ancient family tradition</option>
            </select>
          </div>
        </div>

        <button
          onClick={generateStory}
          disabled={!craftType || !experience || !location || !tradition || isGenerating}
          className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
        >
          <Wand2 className="w-5 h-5" />
          <span>{isGenerating ? 'Crafting Your Story...' : 'Generate AI Story'}</span>
        </button>
      </div>

      {/* Generated Story */}
      {generatedStory && (
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Generated Story</h3>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
            <p className="text-gray-800 leading-relaxed whitespace-pre-line">{generatedStory}</p>
          </div>
          <div className="mt-6 flex space-x-4">
            <button className="bg-purple-600 text-white px-6 py-2 rounded-xl hover:bg-purple-700 transition-colors">
              Copy Story
            </button>
            <button className="border border-purple-600 text-purple-600 px-6 py-2 rounded-xl hover:bg-purple-50 transition-colors">
              Edit Story
            </button>
            <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-xl hover:bg-gray-50 transition-colors">
              Save to Profile
            </button>
          </div>
        </div>
      )}

      {/* Story Prompts */}
      <div className="bg-white rounded-2xl shadow-sm p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Story Inspiration</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {storyPrompts.map((prompt, index) => {
            const Icon = prompt.icon;
            return (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:border-purple-300 transition-colors cursor-pointer">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{prompt.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{prompt.description}</p>
                    <p className="text-sm text-purple-600 font-medium">{prompt.prompt}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StoryGenerator;