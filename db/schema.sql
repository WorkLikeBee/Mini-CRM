CREATE TABLE contacts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    company VARCHAR(50),
    notes VARCHAR(200),
    status VARCHAR(20) DEFAULT 'lead',
    created_at TIMESTAMP DEFAULT NOW()
);