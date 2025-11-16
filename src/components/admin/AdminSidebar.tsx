import React from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LineChart,
  Warehouse,
  BookCheck,
  Settings,
  LogOut,
  Store,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const AdminSidebar: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'fa';

  const navItems = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: t('adminDashboard') },
    { to: '/admin/products', icon: Package, label: t('adminProducts') },
    { to: '/admin/orders', icon: ShoppingCart, label: t('adminOrders') },
    { to: '/admin/customers', icon: Users, label: t('adminCustomers') },
    { to: '/admin/analytics', icon: LineChart, label: t('adminAnalytics') },
  ];

  const erpItems = [
    { to: '/admin/inventory', icon: Warehouse, label: t('adminInventory') },
    { to: '/admin/accounting', icon: BookCheck, label: t('adminAccounting') },
  ];

  const NavItem: React.FC<{ to: string, icon: React.ElementType, label: string }> = ({ to, icon: Icon, label }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          'flex items-center px-4 py-2 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white',
          isActive && 'bg-gray-700 text-white'
        )
      }
    >
      <Icon className={cn('h-5 w-5', isRtl ? 'ml-3' : 'mr-3')} />
      <span>{label}</span>
    </NavLink>
  );

  return (
    <div className="flex flex-col w-64 bg-gray-800 text-white">
      <div className="flex items-center justify-center h-20 border-b border-gray-700">
        <Link to="/admin" className="text-2xl font-bold">
          {t('brandName')}
        </Link>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <nav className="space-y-1">
          {navItems.map(item => <NavItem key={item.to} {...item} />)}
        </nav>
        <hr className="border-gray-700" />
        <h3 className="px-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">ERP</h3>
        <nav className="space-y-1">
          {erpItems.map(item => <NavItem key={item.to} {...item} />)}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-700 space-y-2">
        <NavItem to="/admin/settings" icon={Settings} label={t('adminSettings')} />
        <NavItem to="/" icon={Store} label="View Store" />
        <a href="#" className="flex items-center px-4 py-2 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white">
          <LogOut className={cn('h-5 w-5', isRtl ? 'ml-3' : 'mr-3')} />
          <span>{t('adminSignOut')}</span>
        </a>
      </div>
    </div>
  );
};

export default AdminSidebar;
