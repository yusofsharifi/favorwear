import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { t } = useTranslation();
  const [activeVariant, setActiveVariant] = useState(product.variants[0]);

  return (
    <div className="group relative border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 bg-card">
      <div className="w-full aspect-w-1 aspect-h-1 bg-gray-200 overflow-hidden">
        <img
          src={activeVariant.imageUrl}
          alt={product.name}
          className="w-full h-full object-center object-cover group-hover:opacity-75 transition-opacity duration-300"
        />
      </div>
      <div className="p-4 flex flex-col">
        <div>
          <h3 className="text-sm text-foreground">
            <a href="#">
              <span aria-hidden="true" className="absolute inset-0" />
              {product.name}
            </a>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{product.category}</p>
        </div>
        
        {/* Color Swatches */}
        {product.variants.length > 1 && (
          <div className="mt-3 flex items-center space-x-2 rtl:space-x-reverse">
            {product.variants.map((variant) => (
              <button
                key={variant.color}
                onClick={() => setActiveVariant(variant)}
                className={cn(
                  'h-6 w-6 rounded-full border-2 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring',
                  activeVariant.color === variant.color ? 'ring-2 ring-offset-1 ring-primary' : 'border-gray-300'
                )}
                style={{ backgroundColor: variant.colorHex }}
                aria-label={variant.color}
              />
            ))}
          </div>
        )}

        <div className="flex-1 flex items-end justify-between mt-4">
            <p className="text-lg font-medium text-foreground">${product.basePrice.toFixed(2)}</p>
            <Button size="sm" className="ml-4 rtl:ml-0 rtl:mr-4">
                {t('addToCart')}
            </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
