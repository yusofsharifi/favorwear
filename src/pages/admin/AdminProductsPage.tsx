import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PlusCircle, Trash2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/admin/products/data-table';
import { getColumns } from '@/components/admin/products/columns';
import { mockProducts } from '@/components/FeaturedProducts';
import { Product, ProductVariant } from '@/types';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

const newProductTemplate: Product = {
  id: 0,
  name: '',
  category: '',
  brand: '',
  basePrice: 0,
  variants: [{ color: 'Default', colorHex: '#000000', imageUrl: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400', sizes: [{ size: 'M', stock: 0 }] }],
};

const AdminProductsPage: React.FC = () => {
  const { t } = useTranslation();
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Product>(newProductTemplate);

  useEffect(() => {
    if (isFormOpen) {
      setFormData(productToEdit ? JSON.parse(JSON.stringify(productToEdit)) : { ...newProductTemplate, id: Date.now() });
    }
  }, [isFormOpen, productToEdit]);

  const openNewDialog = () => {
    setProductToEdit(null);
    setIsFormOpen(true);
  };

  const openEditDialog = (product: Product) => {
    setProductToEdit(product);
    setIsFormOpen(true);
  };

  const openDeleteDialog = (product: Product) => {
    setProductToDelete(product);
    setIsAlertOpen(true);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      setProducts(prev => prev.filter(p => p.id !== productToDelete.id));
    }
    setIsAlertOpen(false);
    setProductToDelete(null);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev!, [name]: name === 'basePrice' ? parseFloat(value) || 0 : value }));
  };

  const handleVariantChange = (variantIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const updatedVariants = [...formData.variants];
    updatedVariants[variantIndex] = { ...updatedVariants[variantIndex], [name]: value };
    setFormData(prev => ({ ...prev!, variants: updatedVariants }));
  };

  const handleSizeChange = (variantIndex: number, sizeIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const updatedVariants = [...formData.variants];
    const updatedSizes = [...updatedVariants[variantIndex].sizes];
    updatedSizes[sizeIndex] = { ...updatedSizes[sizeIndex], [name]: name === 'stock' ? parseInt(value) || 0 : value };
    updatedVariants[variantIndex].sizes = updatedSizes;
    setFormData(prev => ({ ...prev!, variants: updatedVariants }));
  };

  const addVariant = () => {
    const newVariant: ProductVariant = { color: '', colorHex: '#000000', imageUrl: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/600x400', sizes: [{ size: '', stock: 0 }] };
    setFormData(prev => ({ ...prev!, variants: [...prev!.variants, newVariant] }));
  };

  const removeVariant = (variantIndex: number) => {
    setFormData(prev => ({ ...prev!, variants: prev!.variants.filter((_, i) => i !== variantIndex) }));
  };

  const addSize = (variantIndex: number) => {
    const updatedVariants = [...formData.variants];
    updatedVariants[variantIndex].sizes.push({ size: '', stock: 0 });
    setFormData(prev => ({ ...prev!, variants: updatedVariants }));
  };

  const removeSize = (variantIndex: number, sizeIndex: number) => {
    const updatedVariants = [...formData.variants];
    updatedVariants[variantIndex].sizes = updatedVariants[variantIndex].sizes.filter((_, i) => i !== sizeIndex);
    setFormData(prev => ({ ...prev!, variants: updatedVariants }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (productToEdit) {
      setProducts(prev => prev.map(p => (p.id === formData.id ? formData : p)));
    } else {
      setProducts(prev => [formData, ...prev]);
    }
    setIsFormOpen(false);
  };

  const columns = useMemo(() => getColumns(t, openEditDialog, openDeleteDialog), [t]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">{t('adminProductsPageTitle')}</h1>
        <Button onClick={openNewDialog}>
          <PlusCircle className="mr-2 h-4 w-4" />
          {t('adminAddProduct')}
        </Button>
      </div>
      <div className="mt-8">
        <DataTable columns={columns} data={products} filterColumnKey="name" filterPlaceholderKey="adminFilterProducts" />
      </div>

      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
          <form onSubmit={handleSave}>
            <DialogHeader>
              <DialogTitle>{productToEdit ? t('adminEditProductTitle') : t('adminNewProductTitle')}</DialogTitle>
              <DialogDescription>{productToEdit ? t('adminProductFormEditDesc') : t('adminProductFormDesc')}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">{t('adminProductName')}</Label>
                <Input id="name" name="name" value={formData.name} onChange={handleFormChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">{t('adminProductCategory')}</Label>
                <Input id="category" name="category" value={formData.category} onChange={handleFormChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="brand" className="text-right">{t('adminProductBrand')}</Label>
                <Input id="brand" name="brand" value={formData.brand} onChange={handleFormChange} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="basePrice" className="text-right">{t('adminProductBasePrice')}</Label>
                <Input id="basePrice" name="basePrice" type="number" step="0.01" value={formData.basePrice} onChange={handleFormChange} className="col-span-3" required />
              </div>

              <Separator className="my-4" />
              <h3 className="text-lg font-medium">{t('adminProductVariants')}</h3>
              
              {formData.variants.map((variant, vIndex) => (
                <div key={vIndex} className="p-4 border rounded-lg space-y-4 relative">
                  {formData.variants.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeVariant(vIndex)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor={`color-${vIndex}`}>{t('adminProductColor')}</Label>
                      <Input id={`color-${vIndex}`} name="color" value={variant.color} onChange={(e) => handleVariantChange(vIndex, e)} required />
                    </div>
                    <div>
                      <Label htmlFor={`colorHex-${vIndex}`}>{t('adminProductColorHex')}</Label>
                      <div className="flex items-center">
                        <Input id={`colorHex-${vIndex}`} name="colorHex" value={variant.colorHex} onChange={(e) => handleVariantChange(vIndex, e)} className="rounded-r-none" required />
                        <Input type="color" value={variant.colorHex} onChange={(e) => handleVariantChange(vIndex, e)} name="colorHex" className="p-1 h-10 w-10 rounded-l-none" />
                      </div>
                    </div>
                     <div>
                      <Label htmlFor={`imageUrl-${vIndex}`}>{t('adminProductImageUrl')}</Label>
                      <Input id={`imageUrl-${vIndex}`} name="imageUrl" value={variant.imageUrl} onChange={(e) => handleVariantChange(vIndex, e)} required />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>{t('adminProductSizes')}</Label>
                    {variant.sizes.map((size, sIndex) => (
                      <div key={sIndex} className="flex items-center gap-2">
                        <Input name="size" placeholder={t('adminProductSize')} value={size.size} onChange={(e) => handleSizeChange(vIndex, sIndex, e)} required />
                        <Input name="stock" type="number" placeholder={t('adminProductStock')} value={size.stock} onChange={(e) => handleSizeChange(vIndex, sIndex, e)} required />
                        <Button type="button" variant="ghost" size="icon" onClick={() => removeSize(vIndex, sIndex)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    ))}
                    <Button type="button" variant="outline" size="sm" onClick={() => addSize(vIndex)}>{t('adminAddSize')}</Button>
                  </div>
                </div>
              ))}
              <Button type="button" variant="outline" onClick={addVariant}>{t('adminAddVariant')}</Button>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">{t('cancel')}</Button>
              </DialogClose>
              <Button type="submit">{t('saveChanges')}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t('adminDeleteConfirmationTitle')}</AlertDialogTitle>
            <AlertDialogDescription>{t('adminDeleteConfirmationDesc')}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive hover:bg-destructive/90">{t('delete')}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminProductsPage;
