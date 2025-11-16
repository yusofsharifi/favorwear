import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/components/admin/products/data-table';
import { getInventoryColumns } from '@/components/admin/inventory/columns';
import { mockInventory } from '@/data/mock-inventory';

const AdminInventoryPage: React.FC = () => {
  const { t } = useTranslation();
  
  const columns = useMemo(() => getInventoryColumns(t), [t]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">{t('adminInventoryPageTitle')}</h1>
      </div>
      <div className="mt-8">
        <DataTable columns={columns} data={mockInventory} filterColumnKey="productName" filterPlaceholderKey="adminFilterInventory" />
      </div>
    </div>
  );
};

export default AdminInventoryPage;
