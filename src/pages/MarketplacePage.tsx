import React, { useState } from 'react';
import { Search, MapPin, Clock, Star } from 'lucide-react';
import { ProductCard, Product } from '../components/ProductCard';
import { SEO } from '../components/SEO';

interface MarketplacePageProps {
  interests: Product[];
  onShowInterest: (product: Product) => void;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({ interests, onShowInterest }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');

  const marketplaceProducts: Product[] = [
    {
      id: 'm1',
      name: 'Wooden Train Set - Gently Used',
      price: 35,
      originalPrice: 65,
      image: 'https://images.pexels.com/photos/6262876/pexels-photo-6262876.jpeg',
      description: 'Beautiful wooden train set in excellent condition, only used for 6 months',
      category: 'Building Toys',
      rating: 4.7,
      reviews: 23,
      seller: 'Sarah M. - California',
      isHandmade: true,
      materials: ['Natural Wood', 'Non-toxic Paint'],
      ageRange: '2-5 years'
    },
    {
      id: 'm2',
      name: 'Organic Cotton Teddy Bear',
      price: 15,
      originalPrice: 30,
      image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg',
      description: 'Soft organic cotton teddy bear, washed and sanitized',
      category: 'Soft Toys',
      rating: 4.9,
      reviews: 18,
      seller: 'Mike L. - Texas',
      isHandmade: true,
      materials: ['Organic Cotton', 'Natural Stuffing'],
      ageRange: '0-4 years'
    },
    {
      id: 'm3',
      name: 'Bamboo Stacking Cups',
      price: 20,
      originalPrice: 40,
      image: 'https://images.pexels.com/photos/4473775/pexels-photo-4473775.jpeg',
      description: 'Complete set of bamboo stacking cups, perfect condition',
      category: 'Educational',
      rating: 4.6,
      reviews: 12,
      seller: 'Anna K. - Florida',
      isHandmade: true,
      materials: ['Bamboo', 'Natural Finish'],
      ageRange: '1-3 years'
    },
    {
      id: 'm4',
      name: 'Wooden Musical Box',
      price: 45,
      originalPrice: 80,
      image: 'https://images.pexels.com/photos/6262887/pexels-photo-6262887.jpeg',
      description: 'Handcrafted wooden musical box with gentle melody',
      category: 'Musical Toys',
      rating: 4.8,
      reviews: 31,
      seller: 'David R. - New York',
      isHandmade: true,
      materials: ['Hardwood', 'Metal Components'],
      ageRange: '1-5 years'
    }
  ];

  const states = ['all', 'California', 'Texas', 'Florida', 'New York', 'Illinois', 'Pennsylvania'];

  const filteredProducts = marketplaceProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLocation = locationFilter === 'all' || 
                           (product.seller && product.seller.includes(locationFilter));
    
    return matchesSearch && matchesLocation;
  });

  return (
    <>
      <SEO 
        title="Marketplace - Buy & Sell Used Plastic-Free Toys | EcoTots"
        description="Shop gently used plastic-free toys or sell your own. Sustainable marketplace for handmade wooden toys, organic soft toys. Cash on delivery available."
        structuredData={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "EcoTots Marketplace",
          "description": "Marketplace for buying and selling used plastic-free toys",
          "mainEntity": {
            "@type": "ItemList",
            "numberOfItems": marketplaceProducts.length,
            "itemListElement": marketplaceProducts.map((product, index) => ({
              "@type": "Product",
              "position": index + 1,
              "name": product.name,
              "description": product.description,
              "image": product.image,
              "offers": {
                "@type": "Offer",
                "price": product.price,
                "priceCurrency": "USD",
                "availability": "https://schema.org/InStock",
                "seller": {
                  "@type": "Person",
                  "name": product.seller
                }
              }
            }))
          }
        }}
      />
      
      <div className="min-h-screen bg-gray-50 pt-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Toy Marketplace
            </h1>
            <p className="text-lg text-gray-600 mb-6">
              Find gently used plastic-free toys at great prices, or sell your own
            </p>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800">
                <strong>How it works:</strong> Browse listings from other parents, contact sellers directly, 
                and arrange pickup or delivery. All toys are pre-screened for safety and quality.
              </p>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search marketplace..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Location Filter */}
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                >
                  <option value="all">All Locations</option>
                  {states.slice(1).map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Marketplace Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">150+</div>
              <div className="text-gray-600">Active Listings</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-gray-600">Happy Families</div>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-3xl font-bold text-orange-600 mb-2">$25</div>
              <div className="text-gray-600">Average Savings</div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {filteredProducts.map(product => (
              <div key={product.id} className="relative">
                <ProductCard
                  product={product}
                  onShowInterest={onShowInterest}
                  isInterested={interests.some(item => item.id === product.id)}
                />
                <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                  Marketplace
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No marketplace items found matching your criteria.</p>
              <p className="text-gray-400 mt-2">Try adjusting your search or location filters.</p>
            </div>
          )}

          {/* Seller CTA */}
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Got Toys to Sell?</h2>
            <p className="text-lg mb-6 opacity-90">
              Turn your gently used plastic-free toys into cash and help other families discover sustainable options.
            </p>
            <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Start Selling Today
            </button>
          </div>
        </div>
      </div>
    </>
  );
};