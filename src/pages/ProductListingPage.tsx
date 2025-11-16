import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { mockProducts } from '@/components/FeaturedProducts';
import FilterSidebar from '@/components/products/FilterSidebar';
import ProductGrid from '@/components/products/ProductGrid';
import { Product } from '@/types';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

const PRODUCTS_PER_PAGE = 9;

const ProductListingPage: React.FC = () => {
  const { t } = useTranslation();
  const [filters, setFilters] = useState({
    categories: [] as string[],
    brands: [] as string[],
    sizes: [] as string[],
    colors: [] as string[],
    priceRange: [0, 500] as [number, number],
  });
  const [sortOption, setSortOption] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);

  const filterOptions = useMemo(() => {
    const categories = [...new Set(mockProducts.map(p => p.category))];
    const brands = [...new Set(mockProducts.map(p => p.brand))];
    const sizes = [...new Set(mockProducts.flatMap(p => p.variants.flatMap(v => v.sizes.map(s => s.size))))];
    const colors = mockProducts.flatMap(p => p.variants.map(v => ({ name: v.color, hex: v.colorHex })));
    const uniqueColors = Array.from(new Map(colors.map(c => [c.name, c])).values());
    return { categories, brands, sizes, colors: uniqueColors };
  }, []);

  const handleFilterChange = (filterType: keyof typeof filters, value: string) => {
    setFilters(prev => {
      const currentValues = prev[filterType] as string[];
      const newValues = currentValues.includes(value)
        ? currentValues.filter(v => v !== value)
        : [...currentValues, value];
      return { ...prev, [filterType]: newValues };
    });
    setCurrentPage(1);
  };

  const handlePriceChange = (value: [number, number]) => {
    setFilters(prev => ({ ...prev, priceRange: value }));
    setCurrentPage(1);
  };

  const filteredAndSortedProducts = useMemo(() => {
    let products = mockProducts.filter(p => {
      const { categories, brands, sizes, colors, priceRange } = filters;
      if (categories.length > 0 && !categories.includes(p.category)) return false;
      if (brands.length > 0 && !brands.includes(p.brand)) return false;
      if (priceRange[0] > p.basePrice || priceRange[1] < p.basePrice) return false;
      if (colors.length > 0 && !p.variants.some(v => colors.includes(v.color))) return false;
      if (sizes.length > 0 && !p.variants.some(v => v.sizes.some(s => sizes.includes(s.size)))) return false;
      return true;
    });

    switch (sortOption) {
      case 'price-asc':
        products.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-desc':
        products.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'newest':
      default:
        products.sort((a, b) => b.id - a.id);
        break;
    }

    return products;
  }, [filters, sortOption]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const sidebarContent = (
    <FilterSidebar
      categories={filterOptions.categories}
      brands={filterOptions.brands}
      sizes={filterOptions.sizes}
      colors={filterOptions.colors}
      priceRange={filters.priceRange}
      selectedCategories={filters.categories}
      selectedBrands={filters.brands}
      selectedSizes={filters.sizes}
      selectedColors={filters.colors}
      onCategoryChange={(value) => handleFilterChange('categories', value)}
      onBrandChange={(value) => handleFilterChange('brands', value)}
      onSizeChange={(value) => handleFilterChange('sizes', value)}
      onColorChange={(value) => handleFilterChange('colors', value)}
      onPriceChange={handlePriceChange}
    />
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="lg:hidden mb-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="w-full">
              <Filter className="mr-2 h-4 w-4" />
              {t('filters')}
            </Button>
          </SheetTrigger>
          <SheetContent side={t('dir') === 'rtl' ? 'right' : 'left'} className="w-full max-w-sm overflow-y-auto">
            <SheetHeader>
              <SheetTitle>{t('filters')}</SheetTitle>
            </SheetHeader>
            <div className="py-4">{sidebarContent}</div>
          </SheetContent>
        </Sheet>
      </div>
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="hidden lg:block">
          {sidebarContent}
        </div>
        <div className="flex-1">
          <ProductGrid
            products={paginatedProducts}
            sortOption={sortOption}
            onSortChange={setSortOption}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalResults={filteredAndSortedProducts.length}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductListingPage;
