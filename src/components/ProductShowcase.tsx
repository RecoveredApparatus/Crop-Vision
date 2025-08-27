import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProductShowcase: React.FC = () => {
  const crops = [
    {
      name: 'The Original',
      subtitle: 'Organic Tomatoes',
      image: 'https://images.pexels.com/photos/1459505/pexels-photo-1459505.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Premium vine-ripened tomatoes',
    },
    {
      name: 'Golden Harvest',
      subtitle: 'Sweet Corn',
      image: 'https://images.pexels.com/photos/1458694/pexels-photo-1458694.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Non-GMO sweet corn varieties',
    },
    {
      name: 'Fresh Greens',
      subtitle: 'Leafy Vegetables',
      image: 'https://images.pexels.com/photos/1656663/pexels-photo-1656663.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Nutrient-rich leafy greens',
    },
  ];

  return (
    <section id="products" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Gallery</h2>
          <p className="text-xl text-gray-600">Discover our collection of carefully analyzed and optimized crops</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {crops.map((crop, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="aspect-square rounded-xl overflow-hidden mb-6">
                  <img
                    src={crop.image}
                    alt={crop.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{crop.name}</h3>
                <p className="text-amber-600 font-semibold mb-3">{crop.subtitle}</p>
                <p className="text-gray-600 mb-6">{crop.description}</p>
                <button className="flex items-center space-x-2 text-green-600 font-semibold hover:text-green-700 transition-colors group">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all duration-300 transform hover:scale-105">
            
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;