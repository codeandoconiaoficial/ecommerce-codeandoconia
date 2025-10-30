import { FormControl, InputLabel, Select, MenuItem, TextField } from '@mui/material';
import {
  productCategoryOptions,
  productConditionOptions,
  productSortOptions,
} from '@/config/productFilters';
import type { Product, ProductFilters } from '@/types';

type SortValue = ProductFilters['sort'];
type ConditionValue = Product['condition'];

export interface FiltersDrawerFieldsProps {
  readonly localFilters: {
    readonly category: string;
    readonly minPrice?: number;
    readonly maxPrice?: number;
    readonly condition?: ConditionValue;
    readonly sort?: SortValue;
  };
  readonly updateLocalFilter: <K extends keyof FiltersDrawerFieldsProps['localFilters']>(
    key: K,
    value: FiltersDrawerFieldsProps['localFilters'][K]
  ) => void;
}

const priceFields = [
  { key: 'minPrice' as const, label: 'Precio Mínimo' },
  { key: 'maxPrice' as const, label: 'Precio Máximo' },
] as const;

const selectConfigs = [
  ['category', 'Categoría', productCategoryOptions, 'Todas'] as const,
  ['condition', 'Condición', productConditionOptions, 'Cualquiera'] as const,
  ['sort', 'Ordenar por', productSortOptions, 'Relevancia'] as const,
] as const;

export const FiltersDrawerFields = ({
  localFilters,
  updateLocalFilter,
}: FiltersDrawerFieldsProps): JSX.Element => {
  return (
    <>
      {selectConfigs.map(([key, label, options, emptyLabel]) => {
        const currentValue =
          key === 'category'
            ? localFilters.category
            : key === 'condition'
              ? (localFilters.condition ?? '')
              : (localFilters.sort ?? '');

        const parseValue = (raw: string) =>
          key === 'category'
            ? raw
            : key === 'condition'
              ? raw
                ? (raw as ConditionValue)
                : undefined
              : raw
                ? (raw as NonNullable<SortValue>)
                : undefined;

        return (
          <FormControl key={key} fullWidth sx={{ mb: 2 }}>
            <InputLabel id={`${key}-select-label`}>{label}</InputLabel>
            <Select
              labelId={`${key}-select-label`}
              id={`${key}-select`}
              value={currentValue}
              label={label}
              onChange={(event) => updateLocalFilter(key, parseValue(event.target.value as string))}
            >
              <MenuItem value="">
                <em>{emptyLabel}</em>
              </MenuItem>
              {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );
      })}

      {priceFields.map((field) => (
        <TextField
          key={field.key}
          fullWidth
          label={field.label}
          type="number"
          value={localFilters[field.key] ?? ''}
          onChange={(event) =>
            updateLocalFilter(
              field.key,
              event.target.value ? Number(event.target.value) : undefined
            )
          }
          sx={{ mb: field.key === 'maxPrice' ? 3 : 2 }}
          inputProps={{ min: 0 }}
        />
      ))}
    </>
  );
};
