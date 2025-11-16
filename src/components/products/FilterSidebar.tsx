import React from 'react';
import { useTranslation } from 'react-i18next';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';

interface FilterSidebarProps {
  categories: string[];
  brands: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  priceRange: [number, number];
  selectedCategories: string[];
  selectedBrands: string[];
  selectedSizes: string[];
  selectedColors: string[];
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onSizeChange: (size: string) => void;
  onColorChange: (color: string) => void;
  onPriceChange: (price: [number, number]) => void;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  categories,
  brands,
  sizes,
  colors,
  priceRange,
  selectedCategories,
  selectedBrands,
  selectedSizes,
  selectedColors,
  onCategoryChange,
  onBrandChange,
  onSizeChange,
  onColorChange,
  onPriceChange,
}) => {
  const { t } = useTranslation();

  return (
    <aside className="w-full lg:w-64 space-y-8">
      <div>
        <h3 className="text-lg font-semibold mb-4">{t('categories')}</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2 rtl:space-x-reverse">
              <Checkbox
                id={`cat-${category}`}
                checked={selectedCategories.includes(category)}
                onCheckedChange={() => onCategoryChange(category)}
              />
              <Label htmlFor={`cat-${category}`} className="font-normal">{category}</Label>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-semibold mb-4">{t('priceRange')}</h3>
        <Slider
          defaultValue={[0, 500]}
          min={0}
          max={500}
          step={10}
          value={priceRange}
          onValueChange={(value) => onPriceChange(value as [number, number])}
        />
        <div className="flex justify-between text-sm text-muted-foreground mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-semibold mb-4">{t('colors')}</h3>
        <div className="flex flex-wrap gap-2">
          {colors.map((color) => (
            <button
              key={color.name}
              onClick={() => onColorChange(color.name)}
              className={`h-8 w-8 rounded-full border-2 ${selectedColors.includes(color.name) ? 'ring-2 ring-offset-2 ring-primary' : ''}`}
              style={{ backgroundColor: color.hex }}
              aria-label={color.name}
            />
          ))}
        </div>
      </div>
      
      <Separator />

      <div>
        <h3 className="text-lg font-semibold mb-4">{t('sizes')}</h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => onSizeChange(size)}
              className={`px-3 py-1 border rounded-md text-sm ${selectedSizes.includes(size) ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <h3 className="text-lg font-semibold mb-4">{t('brands')}</h3>
        <div className="space-y-2">
          {brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2 rtl:space-x-reverse">
              <Checkbox
                id={`brand-${brand}`}
                checked={selectedBrands.includes(brand)}
                onCheckedChange={() => onBrandChange(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="font-normal">{brand}</Label>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;
