import { InventoryItem } from '@/types';
import { mockProducts } from '@/components/FeaturedProducts';

const generateSKU = (productId: number, color: string, size: string) => {
    const colorCode = color.substring(0, 3).toUpperCase();
    const sizeCode = size.replace(' ', '').toUpperCase();
    return `FVW-${productId}-${colorCode}-${sizeCode}`;
}

export const mockInventory: InventoryItem[] = mockProducts.flatMap(product => 
    product.variants.flatMap(variant => 
        variant.sizes.map(size => {
            let status: InventoryItem['status'] = 'In Stock';
            if (size.stock === 0) {
                status = 'Out of Stock';
            } else if (size.stock > 0 && size.stock <= 5) {
                status = 'Low Stock';
            }
            return {
                sku: generateSKU(product.id, variant.color, size.size),
                productName: product.name,
                variantInfo: `${variant.color} / ${size.size}`,
                warehouse: 'Main Warehouse',
                stock: size.stock,
                status: status,
            };
        })
    )
);
