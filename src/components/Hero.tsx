import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';

const Hero: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="relative bg-gray-900">
      <div className="absolute inset-0">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
          alt="Fashion model"
        />
        <div className="absolute inset-0 bg-gray-900 opacity-50"></div>
      </div>
      <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {t('heroTitle')}
        </h1>
        <p className="mt-6 max-w-lg mx-auto text-xl text-gray-300">
          {t('heroSubtitle')}
        </p>
        <div className="mt-8">
          <Button size="lg" asChild>
            <a href="#">{t('shopNow')}</a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
