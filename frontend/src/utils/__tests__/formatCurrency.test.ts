import { formatCurrency } from '../formatCurrency';

describe('formatCurrency', () => {
  it('formats number as ARS currency', () => {
    expect(formatCurrency(1000)).toContain('1.000');
    expect(formatCurrency(1000)).toContain(',00');
  });

  it('handles decimal values', () => {
    expect(formatCurrency(15999.99)).toContain('15.999');
  });
});
