import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { DataTable } from '@/components/admin/products/data-table';
import { getAccountingColumns } from '@/components/admin/accounting/columns';
import { mockChartOfAccounts } from '@/data/mock-chart-of-accounts';

const AdminAccountingPage: React.FC = () => {
  const { t } = useTranslation();
  
  const columns = useMemo(() => getAccountingColumns(t), [t]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">{t('adminAccountingPageTitle')}</h1>
      </div>
      <div className="mt-8">
        <DataTable columns={columns} data={mockChartOfAccounts} filterColumnKey="name" filterPlaceholderKey="filterAccounts" />
      </div>
    </div>
  );
};

export default AdminAccountingPage;
