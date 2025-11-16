import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const { t } = useTranslation();

  const handlePrevious = () => {
    onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center justify-between mt-8">
      <Button onClick={handlePrevious} disabled={currentPage === 1} variant="outline">
        {t('previous')}
      </Button>
      <span className="text-sm text-muted-foreground">
        {t('showing')} {currentPage} {t('of')} {totalPages}
      </span>
      <Button onClick={handleNext} disabled={currentPage === totalPages} variant="outline">
        {t('next')}
      </Button>
    </div>
  );
};

export default Pagination;
