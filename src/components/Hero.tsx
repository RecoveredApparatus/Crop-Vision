import React from 'react';
import { Camera, MessageSquare } from 'lucide-react';

interface HeroProps {
  onAnalyzeClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onAnalyzeClick }) => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-orange-50 to-amber-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Smart Crop Analysis
              <span className="block text-4xl lg:text-5xl text-amber-600 mt-2">
                Delivered with AI Vision
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-lg">
              CropVision is a revolutionary AI platform, providing real-time crop analysis using 
              advanced computer vision to help farmers optimize their harvests and grow sustainably.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onAnalyzeClick}
                className="px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <Camera className="h-5 w-5" />
                <span>Analyze Crops</span>
              </button>
              <button className="px-8 py-4 bg-amber-100 text-amber-800 rounded-lg font-semibold hover:bg-amber-200 transition-all duration-300 flex items-center justify-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Ask AI Expert</span>
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Fresh tomatoes"
                  className="rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.pexels.com/photos/1458694/pexels-photo-1458694.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Corn field"
                  className="rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="space-y-4 mt-8">
                <img
                  src="https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Wheat stalks"
                  className="rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="Green vegetables"
                  className="rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300"
                />
              </div>
            </div>
            
            <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
              <div className="text-green-600 font-bold text-sm">AI Powered</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
};

export default Hero;