import { screen, fireEvent, waitFor } from '@testing-library/react';
import type { RefObject } from 'react';
import type { Product, ProductFilters } from '@/types';
import { ProductsListPage } from '@/pages/products/ProductsListPage';
import { render } from '../test-utils';

interface MockProductsListPageResult {
  readonly products: Product[];
  readonly isLoading: boolean;
  readonly filters: ProductFilters;
  readonly handleFilterChange: jest.Mock;
  readonly clearAllFilters: jest.Mock;
  readonly hasMore: boolean;
  readonly localSearch: string;
  readonly handleSearchChange: jest.Mock;
  readonly openFilters: jest.Mock;
  readonly observerTarget: RefObject<HTMLDivElement>;
}

const mockUseProductsListPage = jest.fn<MockProductsListPageResult, []>();

jest.mock('@/pages/products/useProductsListPage', () => ({
  useProductsListPage: () => mockUseProductsListPage(),
}));

const createHookResponse = (
  overrides: Partial<MockProductsListPageResult> = {}
): MockProductsListPageResult => {
  const baseResponse = {
    products: [
      {
        id: '1',
        title: 'Test Product',
        description: 'Test',
        price: 1000,
        condition: 'new' as const,
        images: [{ id: '1', url: 'https://via.placeholder.com/400x300', alt: 'Test' }],
        stock: 10,
        category: 'Electrónicos',
      },
    ],
    isLoading: false,
    filters: {},
    handleFilterChange: jest.fn(),
    clearAllFilters: jest.fn(),
    hasMore: false,
    localSearch: '',
    handleSearchChange: jest.fn(),
    openFilters: jest.fn(),
    observerTarget: { current: null } as RefObject<HTMLDivElement>,
  };

  return { ...baseResponse, ...overrides };
};

describe('ProductsListPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseProductsListPage.mockReturnValue(createHookResponse());
  });

  it('renders products list page', () => {
    render(<ProductsListPage />);
    expect(screen.getByText('Productos')).toBeInTheDocument();
  });

  it('renders search input', () => {
    render(<ProductsListPage />);
    expect(
      screen.getByPlaceholderText('Buscar productos... (mínimo 3 letras)')
    ).toBeInTheDocument();
  });

  it('renders products', () => {
    render(<ProductsListPage />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('shows loading state', () => {
    mockUseProductsListPage.mockReturnValue(
      createHookResponse({
        products: [],
        isLoading: true,
      })
    );

    render(<ProductsListPage />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('shows empty state when no products', () => {
    mockUseProductsListPage.mockReturnValue(
      createHookResponse({
        products: [],
      })
    );

    render(<ProductsListPage />);
    expect(screen.getByText('No se encontraron productos')).toBeInTheDocument();
  });

  it('calls handleSearchChange when typing', () => {
    const hookResponse = createHookResponse();
    mockUseProductsListPage.mockReturnValue(hookResponse);

    render(<ProductsListPage />);
    const searchInput = screen.getByPlaceholderText('Buscar productos... (mínimo 3 letras)');

    fireEvent.change(searchInput, { target: { value: 'test search' } });
    expect(hookResponse.handleSearchChange).toHaveBeenCalledWith('test search');
  });

  it('shows helper text when localSearch has less than 3 characters', () => {
    mockUseProductsListPage.mockReturnValue(
      createHookResponse({
        localSearch: 'ab',
      })
    );

    render(<ProductsListPage />);
    expect(screen.getByText('Mínimo 3 caracteres para buscar')).toBeInTheDocument();
  });

  it('handles search submission gracefully', () => {
    const hookResponse = createHookResponse({
      products: [],
      handleSearchChange: jest.fn(),
    });
    mockUseProductsListPage.mockReturnValue(hookResponse);

    render(<ProductsListPage />);
    const searchInput = screen.getByPlaceholderText('Buscar productos... (mínimo 3 letras)');

    fireEvent.change(searchInput, { target: { value: 'test search' } });
    expect(hookResponse.handleSearchChange).toHaveBeenCalledWith('test search');
  });

  it('invokes openFilters when filter button is clicked', () => {
    const hookResponse = createHookResponse();
    mockUseProductsListPage.mockReturnValue(hookResponse);

    render(<ProductsListPage />);
    const filterButton = screen.getByRole('button', { name: /filtros/i });

    fireEvent.click(filterButton);
    expect(hookResponse.openFilters).toHaveBeenCalled();
  });

  it('renders multiple products in grid', () => {
    const mockProducts = [
      {
        id: '1',
        title: 'Product 1',
        description: 'Description 1',
        price: 1000,
        condition: 'new' as const,
        images: [],
        stock: 10,
        category: 'Electrónicos',
      },
      {
        id: '2',
        title: 'Product 2',
        description: 'Description 2',
        price: 2000,
        condition: 'used' as const,
        images: [],
        stock: 5,
        category: 'Ofertas',
      },
    ];

    mockUseProductsListPage.mockReturnValue(
      createHookResponse({
        products: mockProducts,
      })
    );

    render(<ProductsListPage />);
    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  it('delegates debounced search through handleSearchChange', async () => {
    const hookResponse = createHookResponse({
      products: [],
      handleSearchChange: jest.fn(),
    });
    mockUseProductsListPage.mockReturnValue(hookResponse);

    render(<ProductsListPage />);
    const searchInput = screen.getByPlaceholderText('Buscar productos... (mínimo 3 letras)');

    fireEvent.change(searchInput, { target: { value: 'abc' } });

    await waitFor(() => {
      expect(hookResponse.handleSearchChange).toHaveBeenCalledWith('abc');
    });
  });

  it('still calls handleSearchChange with short queries', async () => {
    const hookResponse = createHookResponse({
      products: [],
      handleSearchChange: jest.fn(),
    });
    mockUseProductsListPage.mockReturnValue(hookResponse);

    render(<ProductsListPage />);
    const searchInput = screen.getByPlaceholderText('Buscar productos... (mínimo 3 letras)');

    fireEvent.change(searchInput, { target: { value: 'ab' } });

    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(hookResponse.handleSearchChange).toHaveBeenCalledWith('ab');
  });
});
