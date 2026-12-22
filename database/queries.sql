-- 1. Get all clients
SELECT * FROM clients;

-- 2. Get active insurance policies
SELECT * FROM insurance
WHERE state = 1;

-- 3. Get insurance policies with a price greater than 400000
SELECT * FROM insurance
WHERE price > 400000;

-- 4. Get insurance policies ordered by price
SELECT * FROM insurance
ORDER BY price DESC;

-- 5. Get clients and their insurance policies
SELECT
    clients.name,
    clients.email,
    insurance.type,
    insurance.price
FROM clients
INNER JOIN insurance
ON clients.id = insurance.client_id;
