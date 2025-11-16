import React from 'react';
import { useTranslation } from 'react-i18next';
import { Product } from '@/types';
import ProductCard from '@/components/ProductCard';
import Pagination from './Pagination';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Frown } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  sortOption: string;
  onSortChange: (value: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalResults: number;
}

const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  sortOption,
  onSortChange,
  currentPage,
  totalPages,
  onPageChange,
  totalResults
}) => {
  const { t } = useTranslation();

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-muted-foreground">
          {t('showing')} {products.length} {t('of')} {totalResults} {t('results')}
        </p>
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <span className="text-sm text-muted-foreground">{t('sortBy')}:</span>
          <Select value={sortOption} onValueChange={onSortChange}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder={t('sortBy')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">{t('sortNewest')}</SelectItem>
              <SelectItem value="price-asc">{t('sortPriceLowHigh')}</SelectItem>
              <SelectItem value="price-desc">{t('sortPriceHighLow')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {products.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
          )}
        </>
      ) : (
        <div className="text-center py-16">
          <Frown className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-medium">{t('noProductsFound')}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{t('noProductsFoundDesc')}</p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
