import { renderHook, act } from '@testing-library/react';
import { useDebouncedSearch } from '@/shared-hooks/useDebouncedSearch';

describe('useDebouncedSearch', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('does not trigger onSearch when value is shorter than min length', () => {
    const onSearch = jest.fn();
    const { result } = renderHook(() =>
      useDebouncedSearch({ initialValue: '', delay: 300, minLength: 3, onSearch })
    );

    act(() => {
      jest.advanceTimersByTime(300);
    });
    onSearch.mockClear();

    act(() => {
      result.current.handleSearchChange('ab');
      jest.advanceTimersByTime(300);
    });

    expect(onSearch).not.toHaveBeenCalled();
  });

  it('executes onSearch when value reaches the minimum length', () => {
    const onSearch = jest.fn();
    const { result } = renderHook(() =>
      useDebouncedSearch({ initialValue: '', delay: 200, minLength: 3, onSearch })
    );

    act(() => {
      jest.advanceTimersByTime(200);
    });
    onSearch.mockClear();

    act(() => {
      result.current.handleSearchChange('abc');
    });

    act(() => {
      jest.advanceTimersByTime(200);
    });

    expect(onSearch).toHaveBeenLastCalledWith('abc');
  });

  it('syncs local search value with initial value changes', () => {
    const onSearch = jest.fn();
    const { result, rerender } = renderHook(
      ({ initialValue }: { initialValue: string }) =>
        useDebouncedSearch({ initialValue, delay: 100, onSearch }),
      { initialProps: { initialValue: 'init' } }
    );

    expect(result.current.localSearch).toBe('init');

    rerender({ initialValue: 'updated' });

    expect(result.current.localSearch).toBe('updated');
  });
});
