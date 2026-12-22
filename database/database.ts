import Database from 'better-sqlite3';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Creates and manages the SQLite database.
 */
const db = new Database(join(process.cwd(), 'database', 'insurance.db'));

// Enable foreign key validation.
db.pragma('foreign_keys = ON');

/**
 * Reads and executes a SQL file.
 *
 * @param fileName - The SQL file to execute.
 */
function executeSqlFile(fileName: string): void {
  const filePath = join(process.cwd(), 'database', fileName);

  const sql = readFileSync(filePath, 'utf-8');

  db.exec(sql);
}

try {
  // Create database tables.
  executeSqlFile('schema.sql');

  // Insert example data only if the database is empty.
  const result = db
    .prepare('SELECT COUNT(*) AS total FROM clients')
    .get() as { total: number };

  if (result.total === 0) {
    executeSqlFile('seed.sql');
  }

  // Execute SQL queries.
  console.log('Insurance database results:');

  const queries = [
    {
      name: 'All clients',
      sql: 'SELECT * FROM clients'
    },
    {
      name: 'Active insurance policies',
      sql: 'SELECT * FROM insurance WHERE state = 1'
    },
    {
      name: 'Insurance policies over 400000',
      sql: 'SELECT * FROM insurance WHERE price > 400000'
    },
    {
      name: 'Insurance ordered by price',
      sql: 'SELECT * FROM insurance ORDER BY price DESC'
    },
    {
      name: 'Clients and their insurance policies',
      sql: `
        SELECT
          clients.name,
          clients.email,
          insurance.type,
          insurance.price
        FROM clients
        INNER JOIN insurance
          ON clients.id = insurance.client_id
      `
    }
  ];

  for (const query of queries) {
    console.log(`\n${query.name}:`);

    const results = db.prepare(query.sql).all();

    console.table(results);
  }

} catch (error) {
  console.error('Database error:', error);
  process.exitCode = 1;

} finally {
  db.close();
}