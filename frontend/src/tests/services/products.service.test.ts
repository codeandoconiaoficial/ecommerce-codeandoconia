import * as productsService from '@/services/products.service';

describe('products.service', () => {
  describe('getProducts', () => {
    it('returns all products when no filters', async () => {
      const result = await productsService.getProducts({});
      expect(result.length).toBeGreaterThan(0);
    });

    it('filters by category', async () => {
      const result = await productsService.getProducts({ category: 'Electrónicos' });
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((p) => p.category === 'Electrónicos')).toBe(true);
    });

    it('filters by minPrice', async () => {
      const result = await productsService.getProducts({ minPrice: 10000 });
      expect(result.every((p) => p.price >= 10000)).toBe(true);
    });

    it('filters by maxPrice', async () => {
      const result = await productsService.getProducts({ maxPrice: 10000 });
      expect(result.length).toBeGreaterThan(0);
      expect(result.every((p) => p.price <= 10000)).toBe(true);
    });

    it('filters by condition', async () => {
      const result = await productsService.getProducts({ condition: 'new' });
      expect(result.every((p) => p.condition === 'new')).toBe(true);
    });

    it('filters by search term', async () => {
      const result = await productsService.getProducts({ search: 'Laptop' });
      expect(result.length).toBeGreaterThan(0);
      expect(
        result.every(
          (product) =>
            product.title.toLowerCase().includes('laptop') ||
            product.description.toLowerCase().includes('laptop')
        )
      ).toBe(true);
    });

    it('sorts by price ascending', async () => {
      const result = await productsService.getProducts({ sort: 'priceAsc' });
      for (let i = 0; i < result.length - 1; i++) {
        const current = result[i];
        const next = result[i + 1];
        if (current && next) {
          expect(current.price).toBeLessThanOrEqual(next.price);
        }
      }
    });

    it('sorts by price descending', async () => {
      const result = await productsService.getProducts({ sort: 'priceDesc' });
      for (let i = 0; i < result.length - 1; i++) {
        const current = result[i];
        const next = result[i + 1];
        if (current && next) {
          expect(current.price).toBeGreaterThanOrEqual(next.price);
        }
      }
    });

    it('sorts by title ascending', async () => {
      const result = await productsService.getProducts({ sort: 'titleAsc' });
      for (let i = 0; i < result.length - 1; i++) {
        const current = result[i];
        const next = result[i + 1];
        if (current && next) {
          expect(current.title.localeCompare(next.title)).toBeLessThanOrEqual(0);
        }
      }
    });
  });

  describe('getProductById', () => {
    it('returns product by id', async () => {
      const result = await productsService.getProductById('1');
      expect(result.id).toBe('1');
      expect(result.title).toBe('Apple Laptop XPS');
    });

    it('throws error for non-existent id', async () => {
      await expect(productsService.getProductById('999')).rejects.toThrow('Product not found');
    });
  });

  describe('stock management', () => {
    const targetId = '1';
    let originalStock = 0;

    beforeEach(async () => {
      originalStock = (await productsService.getProductById(targetId)).stock;
    });

    afterEach(async () => {
      await productsService.setProductStock(targetId, originalStock);
    });

    it('decrements product stock', async () => {
      const updated = await productsService.decrementProductStock(targetId, 1);
      expect(updated.stock).toBe(originalStock - 1);

      const refreshed = await productsService.getProductById(targetId);
      expect(refreshed.stock).toBe(originalStock - 1);
    });

    it('restores product stock via setter', async () => {
      await productsService.decrementProductStock(targetId, 1);
      const reset = await productsService.setProductStock(targetId, originalStock);
      expect(reset.stock).toBe(originalStock);
    });
  });
});
