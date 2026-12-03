
--DROP TABLE IF EXISTS payment CASCADE;
--DROP TABLE IF EXISTS quote CASCADE;
--DROP TABLE IF EXISTS service_order_service CASCADE;
--DROP TABLE IF EXISTS service_order_part CASCADE;
--DROP TABLE IF EXISTS service_order CASCADE;
--DROP TABLE IF EXISTS service CASCADE;
--DROP TABLE IF EXISTS part CASCADE;
--DROP TABLE IF EXISTS app_user CASCADE;
--DROP TABLE IF EXISTS mechanic CASCADE;
--DROP TABLE IF EXISTS vehicle CASCADE;
--DROP TABLE IF EXISTS client CASCADE;

-- 1. Client
CREATE TABLE client (
    id_client SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    telephone VARCHAR(20) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    cpf VARCHAR(14) NOT NULL UNIQUE
);

CREATE INDEX idx_client_name ON client(name);

-- 2. Vehicle
CREATE TABLE vehicle (
    id_vehicle SERIAL PRIMARY KEY,
    id_client INT NOT NULL,
    license_plate VARCHAR(10) NOT NULL UNIQUE,
    model VARCHAR(50) NOT NULL,
    brand VARCHAR(50) NOT NULL,
    year INT NOT NULL CHECK (year >= 1900),
    type VARCHAR(15) NOT NULL CHECK (type IN ('CAR', 'TRUCK')),
    CONSTRAINT fk_vehicle_client FOREIGN KEY (id_client) REFERENCES client(id_client) ON DELETE RESTRICT
);

-- 3. Mechanic
CREATE TABLE mechanic (
    id_mechanic SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    telephone VARCHAR(20) NOT NULL,
    speciality VARCHAR(60) NOT NULL
);

-- 4. AppUser (Authentication & Access Control)
CREATE TABLE app_user (
    id_user SERIAL PRIMARY KEY,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    user_role VARCHAR(20) NOT NULL
        CHECK (user_role IN ('ADMIN', 'MECHANIC')),
    active BOOLEAN NOT NULL DEFAULT TRUE,
    id_mechanic INT UNIQUE,
    CONSTRAINT fk_app_user_mechanic
        FOREIGN KEY (id_mechanic)
        REFERENCES mechanic(id_mechanic)
        ON DELETE RESTRICT
);

-- 5. Part (Inventory)
CREATE TABLE part (
    id_part SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(200),
    quantity_in_stock INT NOT NULL DEFAULT 0 CHECK (quantity_in_stock >= 0),
    cost_price NUMERIC(10, 2) NOT NULL CHECK (cost_price >= 0),
    sale_price NUMERIC(10, 2) NOT NULL CHECK (sale_price >= 0)
);

-- 6. Service (Catalog)
CREATE TABLE service (
    id_service SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(200),
    labor_price NUMERIC(10, 2) NOT NULL CHECK (labor_price >= 0)
);

-- 7. ServiceOrder
CREATE TABLE service_order (
    id_service_order SERIAL PRIMARY KEY,
    id_vehicle INT NOT NULL,
    id_mechanic INT NOT NULL,
    opening_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completion_date TIMESTAMP NULL,
    description TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN'
        CHECK (status IN ('OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT fk_so_vehicle FOREIGN KEY (id_vehicle) REFERENCES vehicle(id_vehicle) ON DELETE RESTRICT,
    CONSTRAINT fk_so_mechanic FOREIGN KEY (id_mechanic) REFERENCES mechanic(id_mechanic) ON DELETE RESTRICT
);

CREATE INDEX idx_so_opening_date ON service_order(opening_date);

-- 8. ServiceOrderPart
CREATE TABLE service_order_part (
    id_service_order_part SERIAL PRIMARY KEY,
    id_service_order INT NOT NULL,
    id_part INT NOT NULL,
    unit_price NUMERIC(10, 2) NOT NULL CHECK (unit_price >= 0),
    unit_cost NUMERIC(10, 2) NOT NULL CHECK (unit_cost >= 0),
    quantity INT NOT NULL CHECK (quantity > 0),
    CONSTRAINT fk_sop_service_order FOREIGN KEY (id_service_order) REFERENCES service_order(id_service_order) ON DELETE CASCADE,
    CONSTRAINT fk_sop_part FOREIGN KEY (id_part) REFERENCES part(id_part) ON DELETE RESTRICT,
    CONSTRAINT uq_so_part UNIQUE (id_service_order, id_part)
);

-- 9. ServiceOrderService
CREATE TABLE service_order_service (
    id_service_order_service SERIAL PRIMARY KEY,
    id_service_order INT NOT NULL,
    id_service INT NOT NULL,
    labor_price NUMERIC(10, 2) NOT NULL CHECK (labor_price >= 0),
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    CONSTRAINT fk_sos_service_order FOREIGN KEY (id_service_order) REFERENCES service_order(id_service_order) ON DELETE CASCADE,
    CONSTRAINT fk_sos_service FOREIGN KEY (id_service) REFERENCES service(id_service) ON DELETE RESTRICT,
    CONSTRAINT uq_so_service UNIQUE (id_service_order, id_service)
);

-- 10. Quote
CREATE TABLE quote (
    id_quote SERIAL PRIMARY KEY,
    id_service_order INT NOT NULL,
    creation_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    total_amount NUMERIC(10, 2) NOT NULL CHECK (total_amount >= 0),
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    CONSTRAINT fk_quote_service_order FOREIGN KEY (id_service_order) REFERENCES service_order(id_service_order) ON DELETE CASCADE
);

-- 11. Payment
CREATE TABLE payment (
    id_payment SERIAL PRIMARY KEY,
    id_quote INT NOT NULL,
    payment_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    amount NUMERIC(10, 2) NOT NULL CHECK (amount > 0),
    payment_method VARCHAR(25) NOT NULL
        CHECK (payment_method IN ('CASH', 'PIX', 'CREDIT_CARD', 'DEBIT_CARD', 'BANK_TRANSFER')),
    CONSTRAINT fk_payment_quote FOREIGN KEY (id_quote) REFERENCES quote(id_quote) ON DELETE RESTRICT
);