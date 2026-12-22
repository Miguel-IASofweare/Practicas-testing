import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import Database from 'better-sqlite3';
import { getTariff } from './tariff-service';

describe('Insurance Tariff Service', () => {

  let db: Database.Database;

  beforeEach(() => {
    db = new Database(':memory:');

    db.exec(`
      CREATE TABLE tariffs (
        id INTEGER PRIMARY KEY,
        insurance_type TEXT NOT NULL UNIQUE,
        base_price REAL NOT NULL CHECK (base_price > 0),
        discount REAL NOT NULL CHECK (discount BETWEEN 0 AND 1)
      );

      INSERT INTO tariffs VALUES
      (1, 'Insurance-car', 1000000, 0.10);
    `);
  });

  afterEach(() => {
    db.close();
  });

  it('should return an existing tariff', () => {
    const tariff = getTariff(db, 'Insurance-car');

    expect(tariff?.base_price).toBe(1000000);
    expect(tariff?.discount).toBe(0.10);
  });

  it('should return undefined for an unknown tariff', () => {
    const tariff = getTariff(db, 'Insurance-unknown');

    expect(tariff).toBeUndefined();
  });

  it('should reject empty insurance types', () => {
    expect(() => getTariff(db, ''))
      .toThrow('Insurance type is required');
  });

  it('should reject whitespace-only insurance types', () => {
    expect(() => getTariff(db, '   '))
      .toThrow('Insurance type is required');
  });

  it('should reject negative tariff prices', () => {
    expect(() => db.prepare(`
      INSERT INTO tariffs (insurance_type, base_price, discount)
      VALUES (?, ?, ?)
    `).run('Insurance-home', -500000, 0.05)).toThrow();
  });

  it('should reject discounts greater than 100%', () => {
    expect(() => db.prepare(`
      INSERT INTO tariffs (insurance_type, base_price, discount)
      VALUES (?, ?, ?)
    `).run('Insurance-health', 1500000, 1.5)).toThrow();
  });

});