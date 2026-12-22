import { describe, it, expect, vi } from 'vitest';

import {
  calculateInsuranceFromApi,
  InsuranceApiResponse
} from './insurance-integration';

describe('Insurance Integration', () => {

  it('should reject an insurance with an invalid price', async () => {

  const mockFetch = vi.fn().mockResolvedValue({
    id: 1,
    name: 'IAS Industries',
    insuranceType: 'Insurance-car',
    price: 0,
    active: true
  });

  await expect(
    calculateInsuranceFromApi(mockFetch)
  ).rejects.toThrow('Invalid insurance API response');

});

  it('should reject invalid API data', async () => {

  const mockFetch = vi.fn().mockResolvedValue({
    id: 1,
    name: 'IAS Industries',
    insuranceType: 'Insurance-car',
    price: -500000,
    active: true
  });

  await expect(
    calculateInsuranceFromApi(mockFetch)
  ).rejects.toThrow('Invalid insurance API response');

  expect(mockFetch).toHaveBeenCalledTimes(1);

});

  it('should calculate the final price from API data', async () => {

    const result = await calculateInsuranceFromApi();

    expect(result).toBe(900000);
  });

  it('should handle API errors', async () => {

    const mockFetch = vi.fn<
      () => Promise<InsuranceApiResponse>
    >().mockRejectedValue(
      new Error('API unavailable')
    );

    await expect(
      calculateInsuranceFromApi(mockFetch)
    ).rejects.toThrow('API unavailable');

    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

});