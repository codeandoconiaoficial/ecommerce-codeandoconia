import { useState, useEffect, useCallback } from 'react';

interface UseDebouncedSearchProps {
  initialValue?: string;
  delay?: number;
  minLength?: number;
  onSearch: (value: string | undefined) => void;
}

export const useDebouncedSearch = ({
  initialValue = '',
  delay = 1000,
  minLength = 3,
  onSearch,
}: UseDebouncedSearchProps) => {
  const [localSearch, setLocalSearch] = useState<string>(initialValue);

  useEffect(() => {
    setLocalSearch(initialValue);
  }, [initialValue]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch.length >= minLength || localSearch.length === 0) {
        onSearch(localSearch || undefined);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [localSearch, delay, minLength, onSearch]);

  const handleSearchChange = useCallback((value: string) => {
    setLocalSearch(value);
  }, []);

  return {
    localSearch,
    handleSearchChange,
  };
};
