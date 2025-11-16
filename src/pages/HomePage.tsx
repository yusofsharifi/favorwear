import React from 'react';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import FeaturedProducts from '@/components/FeaturedProducts';

const HomePage: React.FC = () => {
    return (
        <>
            <Hero />
            <Features />
            <FeaturedProducts />
        </>
    );
};

export default HomePage;
