import React from 'react';
import { useLocation } from 'wouter';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { categories } from '../data/products';

const CategoriesPage = () => {
  const [, setLocation] = useLocation();

  const handleCategoryClick = (categoryId: string) => {
    setLocation(`/category/${categoryId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Header */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <button
          onClick={() => setLocation('/')}
          className="flex items-center text-gray-600 hover:text-red-600 transition-colors duration-200 mb-8"
          data-testid="button-back-home"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>
      </div>

      {/* Hero Section */}
      <div className="text-center mb-16 px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4 mr-2" />
          All Collections
        </div>
        <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
          Browse Our
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-600"> Jewelry Collections</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover the finest traditional Maharashtrian jewelry, crafted with love and heritage. 
          Each collection tells a story of timeless elegance and cultural richness.
        </p>
      </div>

      {/* Categories Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {categories.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
              data-testid={`category-${category.id}`}
            >
              {/* Circular Image Container */}
              <div className="relative mb-4">
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-amber-300 shadow-lg group-hover:border-red-500 transition-colors duration-300 bg-gradient-to-br from-amber-100 to-red-100 p-2">
                  <div className="w-full h-full rounded-full overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      data-testid={`img-category-${category.id}`}
                    />
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <span className="text-white text-xs font-medium">View Collection</span>
                </div>
              </div>

              {/* Category Name */}
              <div className="text-center">
                <h3 
                  className="text-lg font-serif font-bold text-gray-900 group-hover:text-red-600 transition-colors duration-200 mb-2"
                  data-testid={`text-category-name-${category.id}`}
                >
                  {category.name}
                </h3>
                <p className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors duration-200 line-clamp-2">
                  {category.description}
                </p>
              </div>

              {/* Decorative Elements */}
              <div className="flex justify-center mt-3 space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-1 h-1 bg-red-600 rounded-full"></div>
                <div className="w-1 h-1 bg-amber-600 rounded-full"></div>
                <div className="w-1 h-1 bg-red-600 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Section */}
      <div className="bg-gradient-to-r from-red-600 to-amber-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-white mb-4">
            Handcrafted with Love
          </h2>
          <p className="text-amber-100 text-lg max-w-2xl mx-auto mb-8">
            Every piece in our collection is meticulously crafted by skilled artisans, 
            preserving the traditional techniques passed down through generations.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">100+</div>
              <div className="text-amber-200">Unique Designs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">500+</div>
              <div className="text-amber-200">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold mb-2">25+</div>
              <div className="text-amber-200">Years of Experience</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;