import { describe, it, expect, vi, afterEach } from 'vitest';
import { InsuranceApi } from './insurance-api';

describe('InsuranceApi', () => {

  const service = new InsuranceApi();

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should return users when API responds successfully', async () => {

    const mockUsers = [
      {
        id: 1,
        name: 'Miguel',
        email: 'miguel@example.com'
      }
    ];

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockUsers
    } as Response);

    const result = await service.getUsers();

    expect(result).toEqual(mockUsers);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should throw an error when API fails', async () => {

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false
    } as Response);

    await expect(service.getUsers())
      .rejects.toThrow('Error fetching users');
  });

  it('should throw an error when API returns invalid data', async () => {

    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => [
        {
          id: 'invalid',
          name: 'Miguel',
          email: 'miguel@example.com'
        }
      ]
    } as Response);

    await expect(service.getUsers())
      .rejects.toThrow('Invalid API response');
  });

});