import { useEffect, useMemo, useState } from 'react';
import type { Address, ShipmentQuote } from '@/types';
import { autocompleteAddress, quoteShipment } from '@/services/shipping.service';
import { useCartStore, useAuthStore } from '@/stores';

interface UseCheckoutShippingPage {
  readonly query: string;
  readonly setQuery: (q: string) => void;
  readonly suggestions: readonly Address[];
  readonly selectedAddress: Address | null;
  readonly setSelectedAddress: (a: Address | null) => void;
  readonly quote: ShipmentQuote | null;
  readonly loading: boolean;
}

export const useCheckoutShippingPage = (): UseCheckoutShippingPage => {
  const [query, setQuery] = useState<string>('');
  const [suggestions, setSuggestions] = useState<readonly Address[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [quote, setQuote] = useState<ShipmentQuote | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const items = useCartStore((s) => s.items);
  const setShippingCost = useCartStore((s) => s.setShippingCost);
  const user = useAuthStore((s) => s.user);

  useEffect(() => {
    if (user?.addresses?.[0]) {
      setSelectedAddress(user.addresses[0]);
    }
  }, [user]);

  useEffect(() => {
    let active = true;
    const run = async (): Promise<void> => {
      if (!query || query.length < 3) {
        setSuggestions([]);
        return;
      }
      const results = await autocompleteAddress(query);
      if (active) setSuggestions(results);
    };
    void run();
    return () => {
      active = false;
    };
  }, [query]);

  useEffect(() => {
    let active = true;
    const run = async (): Promise<void> => {
      if (!selectedAddress) return;
      setLoading(true);
      try {
        const itemsArray = Object.values(items);
        const q = await quoteShipment(selectedAddress, itemsArray);
        if (active) {
          setQuote(q);
          setShippingCost(q.cost);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    void run();
    return () => {
      active = false;
    };
  }, [items, selectedAddress, setShippingCost]);

  return { query, setQuery, suggestions, selectedAddress, setSelectedAddress, quote, loading };
};


