import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isRtl = i18n.language === 'fa';

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 w-full border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-foreground">
              {t('brandName')}
            </Link>
          </div>

          {/* Desktop Search and Nav */}
          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
            <div className="w-full max-w-lg">
              <div className="relative">
                <span className={`absolute inset-y-0 flex items-center ${isRtl ? 'right-0 pr-3' : 'left-0 pl-3'}`}>
                  <Search className="h-5 w-5 text-muted-foreground" />
                </span>
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  className={`w-full bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring py-2 ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
                />
              </div>
            </div>
          </div>
          
          <nav className="hidden lg:flex lg:space-x-8 lg:ml-8 rtl:space-x-reverse rtl:ml-0 rtl:mr-8">
            <Link to="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground">{t('navCategories')}</Link>
            <Link to="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground">{t('navBrands')}</Link>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground">{t('navOffers')}</a>
          </nav>

          {/* Icons & Language Switcher */}
          <div className="flex items-center">
            <div className="hidden lg:flex lg:items-center lg:space-x-6 rtl:space-x-reverse">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Heart className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <ShoppingCart className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <User className="h-6 w-6" />
              </a>
            </div>
            
            {/* Language Switcher */}
            <div className="flex items-center ml-4 rtl:ml-0 rtl:mr-4">
                <button onClick={() => changeLanguage('en')} className={`px-2 py-1 text-sm rounded ${i18n.language === 'en' ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>EN</button>
                <span className="text-border">|</span>
                <button onClick={() => changeLanguage('fa')} className={`px-2 py-1 text-sm rounded ${i18n.language === 'fa' ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>FA</button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden ml-2 rtl:ml-0 rtl:mr-2">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-muted-foreground hover:text-foreground">
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <div className="px-2 mb-4">
              <div className="relative">
                <span className={`absolute inset-y-0 flex items-center ${isRtl ? 'right-0 pr-3' : 'left-0 pl-3'}`}>
                  <Search className="h-5 w-5 text-muted-foreground" />
                </span>
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  className={`w-full bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring py-2 ${isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4'}`}
                />
              </div>
            </div>
            <Link to="/products" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-accent">{t('navCategories')}</Link>
            <Link to="/products" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-accent">{t('navBrands')}</Link>
            <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-foreground hover:text-foreground hover:bg-accent">{t('navOffers')}</a>
          </div>
          <div className="pt-4 pb-3 border-t border-border">
            <div className="flex items-center justify-center px-5 space-x-6 rtl:space-x-reverse">
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <Heart className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <ShoppingCart className="h-6 w-6" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground">
                <User className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
