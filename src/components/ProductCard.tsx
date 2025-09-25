import React from 'react';
import { Heart, Star, ShoppingBag } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  category: string;
  rating: number;
  reviews: number;
  seller?: string;
  isHandmade: boolean;
  materials: string[];
  ageRange: string;
}

interface ProductCardProps {
  product: Product;
  onShowInterest: (product: Product) => void;
  isInterested?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onShowInterest, isInterested }) => {
  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            -{discount}%
          </span>
        )}
        {product.isHandmade && (
          <span className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
            Handmade
          </span>
        )}
        <button className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
          <Heart className="h-4 w-4 text-gray-600 hover:text-red-500" />
        </button>
      </div>
      
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-green-600 font-medium">{product.category}</span>
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-sm text-gray-600">{product.rating} ({product.reviews})</span>
          </div>
        </div>
        
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-green-700">${product.price}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
            )}
          </div>
          <span className="text-xs text-gray-500">{product.ageRange}</span>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-3">
          {product.materials.slice(0, 3).map((material, index) => (
            <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              {material}
            </span>
          ))}
          {product.materials.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
              +{product.materials.length - 3} more
            </span>
          )}
        </div>
        
        <button
          onClick={() => onShowInterest(product)}
          className={`w-full py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center space-x-2 ${
            isInterested
              ? 'bg-green-100 text-green-700 border border-green-300'
              : 'bg-green-600 text-white hover:bg-green-700'
          }`}
        >
          <ShoppingBag className="h-4 w-4" />
          <span>{isInterested ? 'Interest Shown' : 'Show Interest'}</span>
        </button>
        
        {product.seller && (
          <p className="text-xs text-gray-500 mt-2">Sold by: {product.seller}</p>
        )}
      </div>
    </div>
  );
};