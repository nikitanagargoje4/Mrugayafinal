import React, { useState } from 'react';
import { Star } from 'lucide-react';
import { useLocation } from 'wouter';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';

const BestsellerCollections = () => {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [, setLocation] = useLocation();

  const collections = [
    {
      id: 1,
      name: 'Royal Thushi Set',
      price: '₹1',
      originalPrice: '₹55000',
      image: '/hero1.jpg',
      rating: 4.8,
      reviews: 124,
      category: 'Traditional',
      description: 'Exquisite traditional Thushi set crafted with finest gold and precious stones, perfect for weddings and special occasions.'
    },
    {
      id: 2,
      name: 'Maharani Necklace',
      price: '₹85000',
      originalPrice: '₹95000',
      image: '/earring2.jpg',
      rating: 4.9,
      reviews: 89,
      category: 'Premium',
      description: 'Royal necklace inspired by Maharashtrian queens, featuring intricate designs and premium gold work.'
    },
    {
      id: 3,
      name: 'Heritage Bangles',
      price: '₹32000',
      originalPrice: '₹38000',
      image: 'https://images.pexels.com/photos/2735981/pexels-photo-2735981.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.7,
      reviews: 67,
      category: 'Bridal',
      description: 'Traditional gold bangles with heritage motifs, a symbol of prosperity and marital bliss.'
    },
    {
      id: 4,
      name: 'Temple Earrings',
      price: '₹18000',
      originalPrice: '₹22000',
      image: 'https://images.pexels.com/photos/1454166/pexels-photo-1454166.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.6,
      reviews: 156,
      category: 'Traditional',
      description: 'Sacred temple-inspired earrings featuring divine motifs and traditional craftsmanship.'
    },
    {
      id: 5,
      name: 'Kundan Maang Tikka',
      price: '₹28000',
      originalPrice: '₹32000',
      image: 'https://images.pexels.com/photos/2735981/pexels-photo-2735981.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.8,
      reviews: 93,
      category: 'Bridal',
      description: 'Elegant Kundan Maang Tikka with precious stones, perfect for bridal occasions and festivals.'
    },
    {
      id: 6,
      name: 'Antique Waist Chain',
      price: '₹35000',
      originalPrice: '₹42000',
      image: 'https://images.pexels.com/photos/1721558/pexels-photo-1721558.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 4.7,
      reviews: 78,
      category: 'Heritage',
      description: 'Antique-style waist chain with traditional patterns, showcasing the rich heritage of Maharashtrian jewelry.'
    }
  ];

  const handleQuickView = (product: any) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-red-100 text-red-800 rounded-full text-sm font-medium mb-4">
            <Star className="w-4 h-4 mr-2" />
            Bestseller Collections
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Most Loved
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-amber-600"> Creations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover our customers' favorite pieces, each crafted with meticulous attention to detail 
            and inspired by centuries of Maharashtrian artistry.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={handleQuickView}
              className="border border-amber-800"
            />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button 
            onClick={() => setLocation('/categories')}
            className="bg-transparent border-2 border-s-yellow-500 text-red-600 hover:bg-red-600 hover:text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
            data-testid="button-view-all-collections"
          >
            View All Collections
          </button>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </section>
  );
};

export default BestsellerCollections;

