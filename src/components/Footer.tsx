import React from 'react';
import { useTranslation } from 'react-i18next';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">{t('footerShop')}</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerNewArrivals')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerMen')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerWomen')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerAccessories')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">{t('footerAbout')}</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerOurStory')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerCareers')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerPress')}</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">{t('footerHelp')}</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerContactUs')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerFAQs')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerShipping')}</a></li>
              <li><a href="#" className="text-base text-muted-foreground hover:text-foreground">{t('footerReturns')}</a></li>
            </ul>
          </div>
           <div className="md:col-span-1">
            <h3 className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">{t('footerFollowUs')}</h3>
            <div className="flex space-x-6 mt-4 rtl:space-x-reverse">
              <a href="#" className="text-muted-foreground hover:text-foreground"><Facebook /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Twitter /></a>
              <a href="#" className="text-muted-foreground hover:text-foreground"><Instagram /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center">
          <p className="text-base text-muted-foreground">{t('footerRights')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
