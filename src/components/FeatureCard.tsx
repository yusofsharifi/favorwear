import React from 'react';
import { LucideProps } from 'lucide-react';

interface FeatureCardProps {
  icon: React.ComponentType<LucideProps>;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => {
  return (
    <div className="text-center p-6 bg-card rounded-lg border">
      <Icon className="mx-auto h-12 w-12 text-primary" />
      <h3 className="mt-6 text-lg font-medium text-card-foreground">{title}</h3>
      <p className="mt-2 text-base text-muted-foreground">{description}</p>
    </div>
  );
};

export default FeatureCard;
