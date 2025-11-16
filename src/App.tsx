import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Routes, Route, Outlet } from 'react-router-dom';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import ProductListingPage from '@/pages/ProductListingPage';

import AdminLayout from '@/components/admin/AdminLayout';
import DashboardPage from '@/pages/admin/DashboardPage';
import AdminProductsPage from '@/pages/admin/AdminProductsPage';
import AdminOrdersPage from '@/pages/admin/AdminOrdersPage';
import AdminInventoryPage from '@/pages/admin/AdminInventoryPage';
import AdminAccountingPage from '@/pages/admin/AdminAccountingPage';

const StorefrontLayout: React.FC = () => (
    <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
            <Outlet />
        </main>
        <Footer />
    </div>
);

function App() {
    const { i18n } = useTranslation();

    useEffect(() => {
        const dir = i18n.language === 'fa' ? 'rtl' : 'ltr';
        document.documentElement.dir = dir;
        document.documentElement.lang = i18n.language;
    }, [i18n.language]);

    return (
        <Routes>
            {/* Customer Facing Storefront */}
            <Route path="/" element={<StorefrontLayout />}>
                <Route index element={<HomePage />} />
                <Route path="products" element={<ProductListingPage />} />
            </Route>

            {/* Admin Panel */}
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="dashboard" element={<DashboardPage />} />
                <Route path="products" element={<AdminProductsPage />} />
                <Route path="orders" element={<AdminOrdersPage />} />
                <Route path="inventory" element={<AdminInventoryPage />} />
                <Route path="accounting" element={<AdminAccountingPage />} />
            </Route>
        </Routes>
    );
}

export default App;
