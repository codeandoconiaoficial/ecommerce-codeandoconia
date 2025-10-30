import { render, screen, fireEvent } from '@testing-library/react';
import { FiltersDrawer } from '@/shared-components/FiltersDrawer';
import { useFiltersDrawer } from '@/shared-components/useFiltersDrawer';

jest.mock('@/shared-components/useFiltersDrawer');

const mockUseFiltersDrawer = useFiltersDrawer as jest.MockedFunction<typeof useFiltersDrawer>;

const buildHookReturn = () => {
  const closeDrawer = jest.fn();
  const updateLocalFilter = jest.fn();
  const applyFilters = jest.fn();
  const clearFilters = jest.fn();

  return {
    drawerOpen: true,
    closeDrawer,
    localFilters: {
      category: '',
      minPrice: undefined,
      maxPrice: undefined,
      condition: undefined,
      sort: undefined,
    },
    updateLocalFilter,
    applyFilters,
    clearFilters,
  };
};

describe('FiltersDrawer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseFiltersDrawer.mockReturnValue(buildHookReturn());
  });

  it('renders header when the drawer is open', () => {
    render(<FiltersDrawer />);
    expect(screen.getByText('Filtros y Orden')).toBeInTheDocument();
  });

  it('does not render content when drawer is closed', () => {
    const hookReturn = buildHookReturn();
    hookReturn.drawerOpen = false;
    mockUseFiltersDrawer.mockReturnValue(hookReturn);

    render(<FiltersDrawer />);
    expect(screen.queryByText('Filtros y Orden')).not.toBeInTheDocument();
  });

  it('triggers close handler from icon button', () => {
    const hookReturn = buildHookReturn();
    mockUseFiltersDrawer.mockReturnValue(hookReturn);

    render(<FiltersDrawer />);
    fireEvent.click(screen.getByLabelText('Cerrar filtros'));

    expect(hookReturn.closeDrawer).toHaveBeenCalled();
  });

  it('delegates category change to updateLocalFilter', () => {
    const hookReturn = buildHookReturn();
    mockUseFiltersDrawer.mockReturnValue(hookReturn);

    render(<FiltersDrawer />);
    fireEvent.mouseDown(screen.getByLabelText('Categoría'));
    fireEvent.click(screen.getByText('Electrónicos'));

    expect(hookReturn.updateLocalFilter).toHaveBeenCalledWith('category', 'Electrónicos');
  });

  it('delegates numeric filter updates', () => {
    const hookReturn = buildHookReturn();
    mockUseFiltersDrawer.mockReturnValue(hookReturn);

    render(<FiltersDrawer />);
    fireEvent.change(screen.getByLabelText('Precio Máximo'), { target: { value: '500' } });

    expect(hookReturn.updateLocalFilter).toHaveBeenCalledWith('maxPrice', 500);
  });

  it('calls applyFilters on button click', () => {
    const hookReturn = buildHookReturn();
    mockUseFiltersDrawer.mockReturnValue(hookReturn);

    render(<FiltersDrawer />);
    fireEvent.click(screen.getByText('Aplicar Filtros'));

    expect(hookReturn.applyFilters).toHaveBeenCalled();
  });

  it('calls clearFilters on reset button click', () => {
    const hookReturn = buildHookReturn();
    mockUseFiltersDrawer.mockReturnValue(hookReturn);

    render(<FiltersDrawer />);
    fireEvent.click(screen.getByText('Limpiar Filtros'));

    expect(hookReturn.clearFilters).toHaveBeenCalled();
  });
});
