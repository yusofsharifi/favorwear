import React from 'react';
import { useTranslation } from 'react-i18next';
import { Product } from '@/types';
import ProductCard from './ProductCard';

export const mockProducts: Product[] = [
  { id: 1, name: 'Classic White Tee', category: 'T-Shirts', brand: 'Faverwear Basics', basePrice: 29.99, variants: [ { color: 'White', colorHex: '#FFFFFF', imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1980', sizes: [{size: 'S', stock: 10}, {size: 'M', stock: 5}] }, { color: 'Black', colorHex: '#000000', imageUrl: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1974', sizes: [{size: 'M', stock: 12}, {size: 'L', stock: 0}] } ] },
  { id: 2, name: 'Slim Fit Denim Jeans', category: 'Jeans', brand: 'Denim Co.', basePrice: 89.99, variants: [ { color: 'Blue', colorHex: '#3b82f6', imageUrl: 'https://images.unsplash.com/photo-1602293589930-45aad59ba3ab?q=80&w=1974', sizes: [{size: '30', stock: 8}, {size: '32', stock: 3}] } ] },
  { id: 3, name: 'Leather Biker Jacket', category: 'Jackets', brand: 'Urban Riders', basePrice: 249.99, variants: [ { color: 'Black', colorHex: '#000000', imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1935', sizes: [{size: 'M', stock: 3}, {size: 'L', stock: 2}] } ] },
  { id: 4, name: 'Minimalist Sneakers', category: 'Shoes', brand: 'Step Up', basePrice: 120.0, variants: [ { color: 'Red', colorHex: '#ef4444', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070', sizes: [{size: '9', stock: 15}, {size: '10', stock: 4}] }, { color: 'White', colorHex: '#FFFFFF', imageUrl: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974', sizes: [{size: '9', stock: 0}, {size: '10', stock: 8}] } ] },
  { id: 5, name: 'Cozy Wool Scarf', category: 'Accessories', brand: 'Warmth', basePrice: 45.50, variants: [ { color: 'Gray', colorHex: '#808080', imageUrl: 'https://images.unsplash.com/photo-1542062700-9b613e5454c9?q=80&w=1974', sizes: [{size: 'One Size', stock: 20}] } ] },
  { id: 6, name: 'Chino Shorts', category: 'Shorts', brand: 'Summer Styles', basePrice: 55.00, variants: [ { color: 'Beige', colorHex: '#F5F5DC', imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=1974', sizes: [{size: 'S', stock: 15}, {size: 'M', stock: 18}] } ] },
  { id: 7, name: 'Formal Dress Shirt', category: 'Shirts', brand: 'Sharp Attire', basePrice: 75.00, variants: [ { color: 'Light Blue', colorHex: '#ADD8E6', imageUrl: 'https://images.unsplash.com/photo-1596755094514-5b92400bfd47?q=80&w=1974', sizes: [{size: 'M', stock: 7}, {size: 'L', stock: 9}] } ] },
  { id: 8, name: 'Cargo Pants', category: 'Pants', brand: 'Utility Wear', basePrice: 95.00, variants: [ { color: 'Khaki', colorHex: '#C3B091', imageUrl: 'https://images.unsplash.com/photo-1604176354204-926873782855?q=80&w=1974', sizes: [{size: '32', stock: 11}, {size: '34', stock: 6}] } ] },
  { id: 9, name: 'Graphic Hoodie', category: 'Hoodies', brand: 'Street Cred', basePrice: 110.00, variants: [ { color: 'Black', colorHex: '#000000', imageUrl: 'https://images.unsplash.com/photo-1556812191-381c7e4d8c0b?q=80&w=2070', sizes: [{size: 'L', stock: 5}, {size: 'XL', stock: 4}] } ] },
  { id: 10, name: 'Running Shoes', category: 'Shoes', brand: 'Fast Lane', basePrice: 150.00, variants: [ { color: 'Neon Green', colorHex: '#39FF14', imageUrl: 'https://images.unsplash.com/photo-1594223274502-942be0e5c843?q=80&w=2070', sizes: [{size: '10', stock: 9}, {size: '11', stock: 7}] } ] },
  { id: 11, name: 'Sun Hat', category: 'Accessories', brand: 'SunShield', basePrice: 35.00, variants: [ { color: 'Straw', colorHex: '#E4D4A2', imageUrl: 'https://images.unsplash.com/photo-1575596426813-58046b69b5a3?q=80&w=1974', sizes: [{size: 'One Size', stock: 25}] } ] },
  { id: 12, name: 'Polo Shirt', category: 'Shirts', brand: 'Classic Club', basePrice: 65.00, variants: [ { color: 'Navy', colorHex: '#000080', imageUrl: 'https://images.unsplash.com/photo-1622560481013-35533b185450?q=80&w=1974', sizes: [{size: 'M', stock: 14}, {size: 'L', stock: 10}] } ] },
];

const FeaturedProducts: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="bg-background">
      <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground">{t('featuredProductsTitle')}</h2>

        <div className="mt-6 grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {mockProducts.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedProducts;
