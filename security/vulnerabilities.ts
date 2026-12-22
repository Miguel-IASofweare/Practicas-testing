/**
 * Security practices for the insurance system.
 */

// 1. Secrets management
// Read secrets from environment variables.
export function getDatabasePassword(): string {
  const password = process.env['DATABASE_PASSWORD'];

  if (!password) {
    throw new Error('Database password is not configured');
  }

  return password;
}

// 2. Input validation
export function validatePrice(price: number): boolean {
  return Number.isFinite(price) && price > 0;
}

// 3. SQL injection prevention
// Use parameterized queries instead of string concatenation.
export function buildClientQuery(name: string) {
  return {
    sql: 'SELECT * FROM clients WHERE name = ?',
    params: [name]
  };
}

// 4. XSS prevention
// Escape HTML special characters.
export function renderUserName(name: string): string {
  return name.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };

    return entities[character];
  });
}

// 5. Password validation
export function validatePassword(password: string): boolean {
  return password.length >= 12;
}

// 6. Access control
export function getInsuranceData(
  userId: number,
  authenticatedUserId: number
): string {
  if (userId !== authenticatedUserId) {
    throw new Error('Access denied');
  }

  return `Insurance information for user ${userId}`;
}