import { render } from '@testing-library/react';
import { useInfiniteScroll } from '@/shared-hooks/useInfiniteScroll';
import { useState } from 'react';

interface TestComponentProps {
  readonly hasMore: boolean;
  readonly isLoading: boolean;
  readonly onLoadMore: () => void;
}

const TestComponent = ({ hasMore, isLoading, onLoadMore }: TestComponentProps) => {
  const ref = useInfiniteScroll({ hasMore, isLoading, onLoadMore });
  const [, setCounter] = useState(0);

  // force re-render to verify cleanup paths when needed
  useState(() => () => setCounter((value) => value + 1));

  return <div data-testid="sentinel" ref={ref} />;
};

describe('useInfiniteScroll', () => {
  let intersectionCallback: IntersectionObserverCallback | undefined;
  const observe = jest.fn();
  const unobserve = jest.fn();

  class MockIntersectionObserver implements IntersectionObserver {
    readonly root: Element | Document | null = null;
    readonly rootMargin = '';
    readonly thresholds: ReadonlyArray<number> = [];

    constructor(callback: IntersectionObserverCallback) {
      intersectionCallback = callback;
    }

    observe = observe;
    unobserve = unobserve;
    disconnect(): void {}
    takeRecords(): IntersectionObserverEntry[] {
      return [];
    }
  }

  beforeEach(() => {
    observe.mockReset();
    unobserve.mockReset();
    intersectionCallback = undefined;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (globalThis as any).IntersectionObserver = MockIntersectionObserver;
  });

  it('invokes onLoadMore when the sentinel intersects', () => {
    const onLoadMore = jest.fn();

    render(<TestComponent hasMore={true} isLoading={false} onLoadMore={onLoadMore} />);

    expect(observe).toHaveBeenCalled();

    const entry: IntersectionObserverEntry = {
      isIntersecting: true,
      intersectionRatio: 1,
      boundingClientRect: {} as DOMRectReadOnly,
      intersectionRect: {} as DOMRectReadOnly,
      rootBounds: null,
      target: document.querySelector('[data-testid="sentinel"]') as Element,
      time: Date.now(),
    };

    intersectionCallback?.([entry], {} as IntersectionObserver);

    expect(onLoadMore).toHaveBeenCalled();
  });

  it('does not trigger load when already loading or hasMore is false', () => {
    const onLoadMore = jest.fn();

    render(<TestComponent hasMore={false} isLoading={false} onLoadMore={onLoadMore} />);
    intersectionCallback?.(
      [
        {
          isIntersecting: true,
          intersectionRatio: 1,
          boundingClientRect: {} as DOMRectReadOnly,
          intersectionRect: {} as DOMRectReadOnly,
          rootBounds: null,
          target: document.createElement('div'),
          time: Date.now(),
        },
      ],
      {} as IntersectionObserver
    );

    render(<TestComponent hasMore={true} isLoading={true} onLoadMore={onLoadMore} />);
    intersectionCallback?.(
      [
        {
          isIntersecting: true,
          intersectionRatio: 1,
          boundingClientRect: {} as DOMRectReadOnly,
          intersectionRect: {} as DOMRectReadOnly,
          rootBounds: null,
          target: document.createElement('div'),
          time: Date.now(),
        },
      ],
      {} as IntersectionObserver
    );

    expect(onLoadMore).not.toHaveBeenCalled();
  });
});
