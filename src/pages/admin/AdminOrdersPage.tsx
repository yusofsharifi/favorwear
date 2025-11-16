import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/components/admin/products/data-table';
import { getOrderColumns } from '@/components/admin/orders/columns';
import { mockOrders } from '@/data/mock-orders';
import { Order } from '@/types';

const AdminOrdersPage: React.FC = () => {
  const { t } = useTranslation();
  
  const columns = useMemo(() => getOrderColumns(t), [t]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">{t('adminOrdersPageTitle')}</h1>
      </div>
      <div className="mt-8">
        <DataTable columns={columns} data={mockOrders} filterColumnKey="customerName" filterPlaceholderKey="adminFilterOrders" />
      </div>
    </div>
  );
};

export default AdminOrdersPage;
