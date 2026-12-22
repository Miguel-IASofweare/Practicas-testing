-- Insert clients
INSERT INTO clients (name, email)
VALUES
('Miguel', 'miguel@example.com'),
('Carlos', 'carlos@example.com'),
('Ana', 'ana@example.com'),
('Laura', 'laura@example.com'),
('Pedro', 'pedro@example.com');

-- Insert insurance policies
INSERT INTO insurance (client_id, type, price, state)
VALUES
(1, 'Car', 500000, 1),
(2, 'Health', 800000, 1),
(3, 'Life', 300000, 0),
(4, 'Home', 600000, 1),
(5, 'Car', 450000, 0);