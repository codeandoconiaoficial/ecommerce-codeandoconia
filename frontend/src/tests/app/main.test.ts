import type { Root } from 'react-dom/client';

jest.mock('@/index.css', () => ({}), { virtual: true });
jest.mock('identity-obj-proxy', () => ({}), { virtual: true });

describe('main entrypoint', () => {
  it('creates and renders the React application', () => {
    const render = jest.fn();
    const createRoot = jest.fn<Root, [Element]>(() => ({ render }) as unknown as Root);

    jest.doMock('react-dom/client', () => ({
      createRoot,
    }));

    const rootElement = document.createElement('div');
    rootElement.setAttribute('id', 'root');
    document.body.appendChild(rootElement);

    jest.isolateModules(() => {
      require('@/main');
    });

    expect(createRoot).toHaveBeenCalledWith(rootElement);
    expect(render).toHaveBeenCalled();
  });
});
