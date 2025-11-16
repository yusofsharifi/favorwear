export interface ProductVariant {
  color: string; // e.g., 'White', 'Blue'
  colorHex: string; // e.g., '#FFFFFF', '#0000FF'
  imageUrl: string;
  sizes: {
    size: string; // e.g., 'S', 'M', 'L', 'XL'
    stock: number;
  }[];
}

export interface Product {
  id: number;
  name: string;
  category: string;
  brand: string;
  basePrice: number;
  variants: ProductVariant[];
}

export type OrderStatus = 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface Order {
    id: string;
    customerName: string;
    date: string;
    status: OrderStatus;
    total: number;
    itemCount: number;
}

export type InventoryStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface InventoryItem {
    sku: string;
    productName: string;
    variantInfo: string; // e.g., "Black / M"
    warehouse: string;
    stock: number;
    status: InventoryStatus;
}

export type AccountType = 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';

export interface ChartOfAccountItem {
    code: string;
    name: string;
    type: AccountType;
    balance: number;
}
