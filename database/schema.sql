-- Enable foreign key validation
PRAGMA foreign_keys = ON;

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE
);

-- Create insurance table
CREATE TABLE IF NOT EXISTS insurance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    client_id INTEGER NOT NULL,
    type TEXT NOT NULL,
    price REAL NOT NULL CHECK (price >= 0),
    state INTEGER NOT NULL CHECK (state IN (0, 1)),

    FOREIGN KEY (client_id) REFERENCES clients(id)
);