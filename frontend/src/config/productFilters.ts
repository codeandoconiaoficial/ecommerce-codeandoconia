import type { Product, ProductFilters } from '@/types';

interface SelectOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

type SortOptionValue = NonNullable<ProductFilters['sort']>;
type ConditionOptionValue = Product['condition'];

export const productCategoryOptions: readonly SelectOption<string>[] = [
  { value: 'Smartphones', label: 'Smartphones' },
  { value: 'Laptops', label: 'Laptops' },
  { value: 'Auriculares', label: 'Auriculares' },
  { value: 'Tablets', label: 'Tablets' },
  { value: 'Smartwatches', label: 'Smartwatches' },
  { value: 'Accesorios', label: 'Accesorios' },
  { value: 'Ofertas', label: 'Ofertas' },
  { value: 'Electrónicos', label: 'Electrónicos' },
  { value: 'Hogar', label: 'Hogar' },
  { value: 'Deportes', label: 'Deportes' },
] as const;

export const productConditionOptions: readonly SelectOption<ConditionOptionValue>[] = [
  { value: 'new', label: 'Nuevo' },
  { value: 'used', label: 'Usado' },
] as const;

export const productSortOptions: readonly SelectOption<SortOptionValue>[] = [
  { value: 'priceAsc', label: 'Precio: Menor a Mayor' },
  { value: 'priceDesc', label: 'Precio: Mayor a Menor' },
  { value: 'titleAsc', label: 'Nombre: A-Z' },
] as const;
