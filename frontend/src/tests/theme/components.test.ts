import { componentsOverrides } from '@/theme/components';

describe('theme components overrides', () => {
  it('defines custom styles for MuiButton and MuiCard', () => {
    expect(componentsOverrides?.MuiButton?.styleOverrides?.root).toMatchObject({
      textTransform: 'none',
    });

    expect(componentsOverrides?.MuiCard?.styleOverrides?.root).toMatchObject({
      borderRadius: expect.any(Number),
    });
  });
});
