import React, { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { ProductCard, Product } from '../components/ProductCard';
import { SEO } from '../components/SEO';

interface ProductsPageProps {
  interests: Product[];
  onShowInterest: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ interests, onShowInterest }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const products: Product[] = [
    {
      id: '1',
      name: 'Wooden Building Blocks Set',
      price: 45,
      originalPrice: 60,
      image: 'https://images.pexels.com/photos/6262876/pexels-photo-6262876.jpeg',
      description: 'Natural wooden blocks for creative building and stacking',
      category: 'Building Toys',
      rating: 4.8,
      reviews: 124,
      isHandmade: true,
      materials: ['Natural Wood', 'Non-toxic Finish'],
      ageRange: '1-5 years'
    },
    {
      id: '2',
      name: 'Organic Cotton Soft Animal',
      price: 25,
      image: 'https://images.pexels.com/photos/1148998/pexels-photo-1148998.jpeg',
      description: 'Cuddly soft toy made from 100% organic cotton',
      category: 'Soft Toys',
      rating: 4.9,
      reviews: 89,
      isHandmade: true,
      materials: ['Organic Cotton', 'Natural Stuffing'],
      ageRange: '0-3 years'
    },
    {
      id: '3',
      name: 'Bamboo Shape Sorter',
      price: 35,
      image: 'https://images.pexels.com/photos/4473775/pexels-photo-4473775.jpeg',
      description: 'Educational shape sorting toy made from sustainable bamboo',
      category: 'Educational',
      rating: 4.7,
      reviews: 156,
      isHandmade: true,
      materials: ['Bamboo', 'Natural Dyes'],
      ageRange: '2-4 years'
    },
    {
      id: '4',
      name: 'Wooden Musical Instruments Set',
      price: 55,
      image: 'https://images.pexels.com/photos/6262887/pexels-photo-6262887.jpeg',
      description: 'Natural wood musical instruments for developing rhythm',
      category: 'Musical Toys',
      rating: 4.6,
      reviews: 78,
      isHandmade: true,
      materials: ['Hardwood', 'Natural Finish'],
      ageRange: '2-6 years'
    },
    {
      id: '5',
      name: 'Natural Wooden Stacking Rings',
      price: 30,
      originalPrice: 40,
      image: 'https://images.pexels.com/photos/4473623/pexels-photo-4473623.jpeg',
      description: 'Classic stacking toy promoting hand-eye coordination',
      category: 'Educational',
      rating: 4.8,
      reviews: 203,
      isHandmade: true,
      materials: ['Natural Wood', 'Vegetable Dyes'],
      ageRange: '1-3 years'
    },
    {
      id: '6',
      name: 'Organic Fabric Books Set',
      price: 20,
      image: 'https://images.pexels.com/photos/1148999/pexels-photo-1148999.jpeg',
      description: 'Soft fabric books perfect for early reading',
      category: 'Books & Learning',
      rating: 4.5,
      reviews: 67,
      isHandmade: true,
      materials: ['Organic Cotton', 'Natural Inks'],
      ageRange: '0-2 years'
    }
  ];

  const categories = ['all', 'Building Toys', 'Soft Toys', 'Educational', 'Musical Toys', 'Books & Learning'];
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-25', label: '$0 - $25' },
    { value: '26-50', label: '$26 - $50' },
    { value: '51-100', label: '$51 - $100' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      matchesPrice = product.price >= min && product.price <= max;
    }
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <>
      <SEO 
        title="Plastic-Free Toys Collection | Handmade Wooden Toys for Toddlers"
        description="Browse our complete collection of plastic-free, handmade toys. Natural wooden toys, organic cotton soft toys, educational bamboo toys. Safe for toddlers 1-5 years."
        structuredData={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "name": "Plastic-Free Toys Collection",
          "description": "Complete collection of handmade, plastic-free toys for toddlers",
          "numberOfItems": products.length,
          "hasPart": products.map(product => ({
            "@type": "Product",
            "name": product.name,
            "description": product.description,
            "image": product.image,
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "USD",
              "availability": "https://schema.org/InStock"
            }
          }))
        }}
      />
      
      <div className="min-h-screen bg-gray-50 pt-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Plastic-Free Toys Collection
            </h1>
            <p className="text-lg text-gray-600">
              Discover our handcrafted, eco-friendly toys made from natural materials
            </p>
          </div>

          {/* Filters */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search toys..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <select
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent appearance-none bg-white"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                >
                  {priceRanges.map(range => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onShowInterest={onShowInterest}
                isInterested={interests.some(item => item.id === product.id)}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No toys found matching your criteria.</p>
              <p className="text-gray-400 mt-2">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};