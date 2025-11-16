import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { mockOrders } from '@/data/mock-orders';
import { DollarSign, ShoppingCart, Users, Truck } from 'lucide-react';

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType }> = ({ title, value, icon: Icon }) => (
    <div className="bg-card p-6 rounded-lg border flex items-center">
        <div className="p-3 rounded-full bg-primary/10 text-primary mr-4">
            <Icon className="h-6 w-6" />
        </div>
        <div>
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
            <p className="text-2xl font-bold mt-1">{value}</p>
        </div>
    </div>
);

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();

  const stats = useMemo(() => {
    const totalRevenue = mockOrders
      .filter(order => order.status === 'Delivered')
      .reduce((sum, order) => sum + order.total, 0);

    const totalSales = mockOrders.filter(order => order.status !== 'Cancelled').length;

    const pendingOrders = mockOrders.filter(order => order.status === 'Pending' || order.status === 'Processing').length;

    return { totalRevenue, totalSales, pendingOrders };
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-foreground">{t('adminWelcome')}</h1>
      <p className="text-muted-foreground mt-2">{t('adminWelcomeDesc')}</p>
      
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
            title={t('totalRevenue')} 
            value={new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(stats.totalRevenue)} 
            icon={DollarSign} 
        />
        <StatCard 
            title={t('totalSales')} 
            value={stats.totalSales.toString()} 
            icon={ShoppingCart} 
        />
        <StatCard 
            title={t('pendingOrders')} 
            value={stats.pendingOrders.toString()} 
            icon={Truck} 
        />
        <StatCard 
            title={t('adminCustomers')} 
            value="0" // Placeholder
            icon={Users} 
        />
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">{t('recentActivity')}</h2>
        <div className="bg-card p-6 rounded-lg border">
            {/* Placeholder for recent activity feed */}
            <p className="text-muted-foreground">No recent activity.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
