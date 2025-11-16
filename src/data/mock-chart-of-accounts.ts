import { ChartOfAccountItem } from '@/types';

export const mockChartOfAccounts: ChartOfAccountItem[] = [
  // Assets (1xxx)
  { code: '1101', name: 'صندوق', type: 'Asset', balance: 15000000 },
  { code: '1102', name: 'بانک', type: 'Asset', balance: 125000000 },
  { code: '1201', name: 'حساب‌های دریافتنی', type: 'Asset', balance: 35000000 },
  { code: '1301', name: 'موجودی کالا', type: 'Asset', balance: 85000000 },
  { code: '1401', name: 'اثاثه و منصوبات', type: 'Asset', balance: 25000000 },

  // Liabilities (2xxx)
  { code: '2101', name: 'حساب‌های پرداختنی', type: 'Liability', balance: 45000000 },
  { code: '2102', name: 'اسناد پرداختنی', type: 'Liability', balance: 20000000 },

  // Equity (3xxx)
  { code: '3101', name: 'سرمایه', type: 'Equity', balance: 200000000 },
  { code: '3201', name: 'سود انباشته', type: 'Equity', balance: 60000000 },

  // Revenue (4xxx)
  { code: '4101', name: 'درآمد فروش کالا', type: 'Revenue', balance: 150000000 },
  { code: '4102', name: 'درآمد خدمات', type: 'Revenue', balance: 5000000 },

  // Expenses (5xxx)
  { code: '5101', name: 'هزینه حقوق و دستمزد', type: 'Expense', balance: 25000000 },
  { code: '5102', name: 'هزینه اجاره', type: 'Expense', balance: 12000000 },
  { code: '5103', name: 'هزینه بازاریابی', type: 'Expense', balance: 8000000 },
  { code: '5104', name: 'بهای تمام شده کالای فروش رفته', type: 'Expense', balance: 70000000 },
];
