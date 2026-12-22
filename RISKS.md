# Known Risks

## 1. API availability

External APIs may become unavailable.

Mitigation: Handle API errors using try/catch.

## 2. Invalid data

API responses may contain invalid values.

Mitigation: Validate data before processing.

## 3. Database errors

SQLite operations may fail.

Mitigation: Use transactions and database constraints.

## 4. Security

User input may contain malicious information.

Mitigation: Validate inputs and use parameterized SQL queries.

## 5. Test coverage

Some application behaviors may not be covered by unit tests.

Mitigation: Add tests for critical business rules.