import { describe, it, expect } from 'vitest';

import {
  validatePrice,
  buildClientQuery,
  renderUserName,
  validatePassword,
  getInsuranceData
} from './vulnerabilities';

describe('Insurance Security Tests', () => {

  it('should reject negative prices', () => {
    expect(validatePrice(-500)).toBe(false);
  });

  it('should accept valid prices', () => {
    expect(validatePrice(500000)).toBe(true);
  });

  it('should use parameterized SQL queries', () => {
    const query = buildClientQuery("' OR 1=1 --");

    expect(query.sql).toContain('?');
    expect(query.params).toEqual(["' OR 1=1 --"]);
  });

  it('should escape HTML characters', () => {
    const result = renderUserName('<script>alert(1)</script>');

    expect(result).not.toContain('<script>');
  });

  it('should reject short passwords', () => {
    expect(validatePassword('1234')).toBe(false);
  });

  it('should accept long passwords', () => {
    expect(validatePassword('SecurePassword123')).toBe(true);
  });

  it('should deny unauthorized access', () => {
    expect(() => getInsuranceData(1, 2))
      .toThrow('Access denied');
  });

  it('should allow authorized access', () => {
    expect(getInsuranceData(1, 1))
      .toBe('Insurance information for user 1');
  });

});