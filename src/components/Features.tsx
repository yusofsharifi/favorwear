import React from 'react';
import { useTranslation } from 'react-i18next';
import FeatureCard from './FeatureCard';
import { Truck, ShieldCheck, Tag, Headset } from 'lucide-react';

const Features: React.FC = () => {
  const { t } = useTranslation();

  const featuresData = [
    {
      icon: Truck,
      title: t('featureFastDelivery'),
      description: t('featureFastDeliveryDesc'),
    },
    {
      icon: ShieldCheck,
      title: t('featureSecurePayment'),
      description: t('featureSecurePaymentDesc'),
    },
    {
      icon: Tag,
      title: t('featureBestPrices'),
      description: t('featureBestPricesDesc'),
    },
    {
      icon: Headset,
      title: t('feature247Support'),
      description: t('feature247SupportDesc'),
    },
  ];

  return (
    <section className="bg-secondary/50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {featuresData.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
