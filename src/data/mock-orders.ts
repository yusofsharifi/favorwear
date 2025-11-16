import { Order } from '@/types';

export const mockOrders: Order[] = [
  { id: 'ORD001', customerName: 'John Doe', date: '2025-07-15', status: 'Delivered', total: 119.98, itemCount: 2 },
  { id: 'ORD002', customerName: 'Jane Smith', date: '2025-07-14', status: 'Shipped', total: 89.99, itemCount: 1 },
  { id: 'ORD003', customerName: 'Mike Johnson', date: '2025-07-14', status: 'Processing', total: 249.99, itemCount: 1 },
  { id: 'ORD004', customerName: 'Emily Davis', date: '2025-07-13', status: 'Pending', total: 165.50, itemCount: 3 },
  { id: 'ORD005', customerName: 'Chris Wilson', date: '2025-07-12', status: 'Cancelled', total: 75.00, itemCount: 1 },
  { id: 'ORD006', customerName: 'Sarah Brown', date: '2025-07-11', status: 'Delivered', total: 35.00, itemCount: 1 },
  { id: 'ORD007', customerName: 'David Miller', date: '2025-07-10', status: 'Delivered', total: 260.00, itemCount: 2 },
  { id: 'ORD008', customerName: 'Laura Garcia', date: '2025-07-09', status: 'Shipped', total: 55.00, itemCount: 1 },
  { id: 'ORD009', customerName: 'James Rodriguez', date: '2025-07-08', status: 'Processing', total: 110.00, itemCount: 1 },
  { id: 'ORD010', customerName: 'Patricia Martinez', date: '2025-07-07', status: 'Pending', total: 150.00, itemCount: 1 },
];
