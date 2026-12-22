import { describe, it, expect } from 'vitest';
import { Insurance } from './insurance';

describe('Insurance Model', () => {
  const createInsurance = (type: string, price: number = 1000000) =>
    new Insurance(
      'IAS Industries',
      'Medellin',
      new Date(2026, 0, 1),
      new Date(2027, 0, 1),
      type,
      true,
      price,
    );

  it('should calculate 10% discount for car insurance', () => {
    const insurance = createInsurance('Insurance-car');

    expect(insurance.calculateDiscount()).toBe(100000);
  });

  it('should calculate 15% discount for health insurance', () => {
    const insurance = createInsurance('Insurance-health');

    expect(insurance.calculateDiscount()).toBe(150000);
  });

  it('should calculate 5% discount for home insurance', () => {
    const insurance = createInsurance('Insurance-home');

    expect(insurance.calculateDiscount()).toBe(50000);
  });

  it('should calculate the final price', () => {
    const insurance = createInsurance('Insurance-car');

    expect(insurance.calculateFinalPrice()).toBe(900000);
  });

  it('should reject negative prices', () => {
    expect(() => createInsurance('Insurance-car', -100)).toThrow(
      'Insurance price must be greater than zero',
    );
  });

  it('should reject invalid dates', () => {
    expect(
      () =>
        new Insurance(
          'IAS Industries',
          'Medellin',
          new Date(2027, 0, 1),
          new Date(2026, 0, 1),
          'Insurance-car',
          true,
          1000000,
        ),
    ).toThrow('End date must be after start date');
  });
});
