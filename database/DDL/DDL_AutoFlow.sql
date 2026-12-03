-- ============================================================================
-- AutoFlow - Workshop Management System
-- DDL Script (PostgreSQL) - Aligned with Class Diagram (10 Tables - 3FN)
-- ============================================================================

-- 1. Remove as tabelas existentes
DROP TABLE IF EXISTS setting CASCADE;
DROP TABLE IF EXISTS payment CASCADE;
DROP TABLE IF EXISTS quote CASCADE;
DROP TABLE IF EXISTS service_order_service CASCADE;
DROP TABLE IF EXISTS service_order_part CASCADE;
DROP TABLE IF EXISTS service_order CASCADE;
DROP TABLE IF EXISTS app_user CASCADE;
DROP TABLE IF EXISTS service CASCADE;
DROP TABLE IF EXISTS part CASCADE;
DROP TABLE IF EXISTS vehicle CASCADE;
DROP TABLE IF EXISTS mechanic CASCADE;
DROP TABLE IF EXISTS client CASCADE;

-- 2. Client
CREATE TABLE client (
    id_client SERIAL PRIMARY KEY,
    name VARCHAR(100),
    telephone VARCHAR(20),
    email VARCHAR(120) UNIQUE,
    cpf VARCHAR(14) UNIQUE
);

CREATE INDEX idx_client_name ON client(name);

-- 3. Vehicle
CREATE TABLE vehicle (
    id_vehicle SERIAL PRIMARY KEY,
    id_client INT,
    license_plate VARCHAR(10) UNIQUE,
    model VARCHAR(50),
    brand VARCHAR(50),
    year INT CHECK (year >= 1900),
    type VARCHAR(15) CHECK (type IN ('CAR', 'TRUCK')),
    CONSTRAINT fk_vehicle_client
        FOREIGN KEY (id_client) REFERENCES client(id_client) ON DELETE RESTRICT
);

-- 4. Mechanic
CREATE TABLE mechanic (
    id_mechanic SERIAL PRIMARY KEY,
    name VARCHAR(100),
    telephone VARCHAR(20),
    speciality VARCHAR(60)
);

-- 5. App User
CREATE TABLE app_user (
    id_user SERIAL PRIMARY KEY,
    email VARCHAR(120) UNIQUE,
    password_hash VARCHAR(255),
    user_role VARCHAR(20) CHECK (user_role IN ('ADMIN', 'MECHANIC')),
    active BOOLEAN DEFAULT TRUE,
    id_mechanic INT UNIQUE,
    CONSTRAINT fk_app_user_mechanic
        FOREIGN KEY (id_mechanic) REFERENCES mechanic(id_mechanic) ON DELETE RESTRICT
);

-- 6. Part (Inventory)
CREATE TABLE part (
    id_part SERIAL PRIMARY KEY,
    name VARCHAR(100),
    description VARCHAR(200),
    quantity_in_stock INT DEFAULT 0 CHECK (quantity_in_stock >= 0),
    cost_price NUMERIC(10, 2) CHECK (cost_price >= 0),
    sale_price NUMERIC(10, 2) CHECK (sale_price >= 0)
);

-- 7. Service (Catalog)
CREATE TABLE service (
    id_service SERIAL PRIMARY KEY,
    name VARCHAR(100),
    description VARCHAR(200),
    labor_price NUMERIC(10, 2) CHECK (labor_price >= 0)
);

-- 8. Service Order
CREATE TABLE service_order (
    id_service_order SERIAL PRIMARY KEY,
    id_vehicle INT,
    id_mechanic INT,
    opening_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completion_date TIMESTAMP,
    description TEXT,
    status VARCHAR(20) DEFAULT 'OPEN'
        CHECK (status IN ('OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT fk_so_vehicle
        FOREIGN KEY (id_vehicle) REFERENCES vehicle(id_vehicle) ON DELETE RESTRICT,
    CONSTRAINT fk_so_mechanic
        FOREIGN KEY (id_mechanic) REFERENCES mechanic(id_mechanic) ON DELETE RESTRICT
);

CREATE INDEX idx_so_opening_date ON service_order(opening_date);

-- 9. ServiceOrderPart (ServiceOrder <-> Part)
CREATE TABLE service_order_part (
    id_service_order_part SERIAL PRIMARY KEY,
    id_service_order INT,
    id_part INT,
    unit_price NUMERIC(10, 2) CHECK (unit_price >= 0),
    unit_cost NUMERIC(10, 2) CHECK (unit_cost >= 0),
    quantity INT CHECK (quantity > 0),
    CONSTRAINT fk_sop_service_order
        FOREIGN KEY (id_service_order) REFERENCES service_order(id_service_order) ON DELETE CASCADE,
    CONSTRAINT fk_sop_part
        FOREIGN KEY (id_part) REFERENCES part(id_part) ON DELETE RESTRICT,
    CONSTRAINT uq_so_part UNIQUE (id_service_order, id_part)
);

-- 10. ServiceOrderService (ServiceOrder <-> Service)
CREATE TABLE service_order_service (
    id_service_order_service SERIAL PRIMARY KEY,
    id_service_order INT,
    id_service INT,
    labor_price NUMERIC(10, 2) CHECK (labor_price >= 0),
    quantity INT DEFAULT 1 CHECK (quantity > 0),
    CONSTRAINT fk_sos_service_order
        FOREIGN KEY (id_service_order) REFERENCES service_order(id_service_order) ON DELETE CASCADE,
    CONSTRAINT fk_sos_service
        FOREIGN KEY (id_service) REFERENCES service(id_service) ON DELETE RESTRICT,
    CONSTRAINT uq_so_service UNIQUE (id_service_order, id_service)
);

-- 11. Quote
CREATE TABLE quote (
    id_quote SERIAL PRIMARY KEY,
    id_service_order INT,
    creation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount NUMERIC(10, 2) CHECK (total_amount >= 0),
    status VARCHAR(20) DEFAULT 'PENDING'
        CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED')),
    CONSTRAINT fk_quote_service_order
        FOREIGN KEY (id_service_order) REFERENCES service_order(id_service_order) ON DELETE CASCADE
);

-- 12. Payment
CREATE TABLE payment (
    id_payment SERIAL PRIMARY KEY,
    id_quote INT,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    amount NUMERIC(10, 2) CHECK (amount > 0),
    payment_method VARCHAR(25)
        CHECK (payment_method IN ('CASH', 'PIX', 'CREDIT_CARD', 'DEBIT_CARD', 'BANK_TRANSFER')),
    CONSTRAINT fk_payment_quote
        FOREIGN KEY (id_quote) REFERENCES quote(id_quote) ON DELETE RESTRICT
);

-- 11. Setting
CREATE TABLE setting (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value VARCHAR(500)
);
