import { Insurance } from '../models/insurance';

/**
 * Defines the response from the insurance API.
 */
export interface InsuranceApiResponse {
  id: number;
  name: string;
  insuranceType: string;
  price: number;
  active: boolean;
}

/**
 * Simulates an external insurance API.
 *
 * @returns Insurance information.
 */
export async function fetchInsurance(): Promise<InsuranceApiResponse> {
  return {
    id: 1,
    name: 'IAS Industries',
    insuranceType: 'Insurance-car',
    price: 1000000,
    active: true
  };
}

/**
 * Integrates API data with the insurance model.
 *
 * @param fetchFn - Function used to fetch insurance information.
 * @returns The final insurance price.
 */
export async function calculateInsuranceFromApi(
  fetchFn: () => Promise<InsuranceApiResponse> = fetchInsurance
): Promise<number> {

  const response = await fetchFn();

  if (
  !response ||
  typeof response.name !== 'string' ||
  response.name.trim() === '' ||
  typeof response.insuranceType !== 'string' ||
  response.insuranceType.trim() === '' ||
  typeof response.price !== 'number' ||
  !Number.isFinite(response.price) ||
  response.price <= 0 ||
  typeof response.active !== 'boolean'
) {
  throw new Error('Invalid insurance API response');
}

  const insurance = new Insurance(
    response.name,
    'Medellin',
    new Date(2026, 0, 1),
    new Date(2027, 0, 1),
    response.insuranceType,
    response.active,
    response.price
  );

  return insurance.calculateFinalPrice();

  
}

