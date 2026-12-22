-- Create insurance tariffs table.
CREATE TABLE IF NOT EXISTS tariffs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    insurance_type TEXT NOT NULL UNIQUE,
    base_price REAL NOT NULL CHECK (base_price > 0),
    discount REAL NOT NULL CHECK (discount BETWEEN 0 AND 1)
);

-- Insert example tariffs.
INSERT OR IGNORE INTO tariffs (
    insurance_type,
    base_price,
    discount
)
VALUES
    ('Insurance-car', 1000000, 0.10),
    ('Insurance-health', 1500000, 0.15),
    ('Insurance-home', 800000, 0.05);