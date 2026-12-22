import { describe, it, expect, vi } from 'vitest';
import { InsuranceApi } from './insurance-api';

// Mock the global fetch function.
vi.stubGlobal('fetch', vi.fn());

describe('Insurance API Mock', () => {
  it('should return mocked users', async () => {
    const mockUsers = [
      {
        id: 1,
        name: 'Miguel',
        email: 'miguel@example.com',
      },
    ];

    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => mockUsers,
    } as Response);

    const service = new InsuranceApi();

    const users = await service.getUsers();

    expect(users).toEqual(mockUsers);
    expect(fetch).toHaveBeenCalled();
  });
});
