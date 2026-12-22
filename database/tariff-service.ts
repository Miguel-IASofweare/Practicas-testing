import Database from 'better-sqlite3';

/**
 * Defines an insurance tariff.
 */
export interface Tariff {
  id: number;
  insurance_type: string;
  base_price: number;
  discount: number;
}

/**
 * Gets an insurance tariff from SQLite.
 *
 * @param db - The database connection.
 * @param insuranceType - The insurance type.
 * @returns The tariff or undefined if not found.
 */
export function getTariff(
  db: Database.Database,
  insuranceType: string
): Tariff | undefined {

  if (!insuranceType.trim()) {
    throw new Error('Insurance type is required');
  }

  const query = db.prepare(`
    SELECT id, insurance_type, base_price, discount
    FROM tariffs
    WHERE insurance_type = ?
  `);

  return query.get(insuranceType) as Tariff | undefined;
}