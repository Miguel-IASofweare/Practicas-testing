import Database from 'better-sqlite3';
import { join } from 'node:path';

const db = new Database(
  join(process.cwd(), 'database', 'insurance.db')
);

db.pragma('foreign_keys = ON');

/**
 * Creates a client and an insurance policy
 * in a single transaction.
 */
const createInsurance = db.transaction(() => {

  // Insert a new client.
  const client = db.prepare(`
    INSERT INTO clients (name, email)
    VALUES (?, ?)
  `).run('Andres', 'andres@example.com');

  // Get the new client ID.
  const clientId = client.lastInsertRowid;

  // Insert the client's insurance policy.
  db.prepare(`
    INSERT INTO insurance (client_id, type, price, state)
    VALUES (?, ?, ?, ?)
  `).run(clientId, 'Car', 900000, 1);

});

try {

  createInsurance();

  console.log('Transaction completed successfully');

} catch (error) {

  console.error('Transaction failed:', error);

} finally {

  db.close();

}