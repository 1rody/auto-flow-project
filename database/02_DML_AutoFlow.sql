-- ============================================================================
-- AutoFlow - Workshop Management System
-- DML Script (PostgreSQL) - Valores em Português
-- ============================================================================

-- 1. Clients (Clientes)
INSERT INTO client (name, telephone, email, cpf) VALUES
('Mariana Souza', '(71) 99999-1111', 'mariana.souza@email.com', '444.444.444-44'),
('Roberto Mendes', '(71) 98888-2222', 'roberto.mendes@email.com', '555.555.555-55'),
('Fernanda Lima', '(71) 97777-3333', 'fernanda.lima@email.com', '666.666.666-66'),
('Lucas Andrade', '(71) 96666-4444', 'lucas.andrade@email.com', '777.777.777-77');

-- 2. Vehicles (Veículos)
INSERT INTO vehicle (id_client, license_plate, model, brand, year, type) VALUES
(1, 'ABC-1234', 'Uno Vivace', 'Fiat', 2015, 'CAR'),
(2, 'XYZ-9876', 'Gol G6', 'Volkswagen', 2018, 'CAR'),
(3, 'JKL-4567', 'Accelo 815', 'Mercedes-Benz', 2020, 'TRUCK'),
(4, 'MNO-3210', 'VM 270', 'Volvo', 2019, 'TRUCK');

-- 3. Mechanics (Mecânicos)
INSERT INTO mechanic (name, telephone, speciality) VALUES
('Jorge Santos', '(71) 99111-1001', 'Mecânica Geral e Motor'),
('Carlos Almeida', '(71) 99222-2002', 'Linha Diesel e Caminhões'),
('Pedro Henrique', '(71) 99333-3003', 'Suspensão e Freios');

-- 4. Parts (Peças em Estoque)
INSERT INTO part (name, description, quantity_in_stock, cost_price, sale_price) VALUES
('Óleo Sintético 5W30', 'Óleo de motor sintético 1L API SP', 40, 28.00, 48.00),
('Filtro de Óleo', 'Filtro de óleo blindado universal', 25, 15.00, 32.00),
('Jogo de Pastilhas Dianteiras', 'Pastilhas de freio dianteiras de cerâmica', 12, 85.00, 160.00),
('Filtro de Ar Linha Pesada', 'Filtro de ar para motor diesel de caminhão', 8, 95.00, 180.00);

-- 5. Services (Catálogo de Serviços)
INSERT INTO service (name, description, labor_price) VALUES
('Troca de Óleo e Filtro', 'Drenagem completa do óleo do motor e substituição do filtro', 80.00),
('Troca de Pastilhas de Freio', 'Inspeção do sistema e substituição das pastilhas dianteiras', 140.00),
('Revisão Preventiva Diesel', 'Checagem completa de injeção diesel, filtro de ar e fluidos', 320.00);

-- 6. Service Orders (Ordens de Serviço)
INSERT INTO service_order (id_vehicle, id_mechanic, opening_date, completion_date, description, status) VALUES
(1, 1, '2026-11-28 08:30:00', '2026-11-28 11:00:00', 'Revisão periódica com troca de óleo e verificação de ruído nos freios', 'COMPLETED'),
(2, 3, '2026-12-01 09:15:00', NULL, 'Chiado ao frear em baixa velocidade na roda dianteira', 'IN_PROGRESS'),
(3, 2, '2026-12-02 10:00:00', NULL, 'Manutenção preventiva programada de 60.000 km da linha diesel', 'OPEN');

-- 7. ServiceOrderParts (Peças Utilizadas nas OS)
INSERT INTO service_order_part (id_service_order, id_part, unit_price, unit_cost, quantity) VALUES
(1, 1, 48.00, 28.00, 4),
(1, 2, 32.00, 15.00, 1),
(2, 3, 160.00, 85.00, 1),
(3, 4, 180.00, 95.00, 1);

-- 8. ServiceOrderServices (Serviços Executados nas OS)
INSERT INTO service_order_service (id_service_order, id_service, labor_price, quantity) VALUES
(1, 1, 80.00, 1),
(2, 2, 140.00, 1),
(3, 3, 320.00, 1);

-- 9. Quotes (Orçamentos)
INSERT INTO quote (id_service_order, creation_date, total_amount, status) VALUES
(1, '2026-11-28 08:45:00', 304.00, 'APPROVED'),
(2, '2026-12-01 09:30:00', 300.00, 'APPROVED'),
(3, '2026-12-02 10:15:00', 500.00, 'PENDING');

-- 10. Payments (Pagamentos)
INSERT INTO payment (id_quote, payment_date, amount, payment_method) VALUES
(1, '2026-11-28 11:05:00', 304.00, 'PIX');