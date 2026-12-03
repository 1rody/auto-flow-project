
-- 1. Clients 
INSERT INTO client (name, telephone, email, cpf) VALUES
('Mariana Souza', '(71) 99999-1111', 'mariana.souza@email.com', '444.444.444-44'),
('Roberto Mendes', '(71) 98888-2222', 'roberto.mendes@email.com', '555.555.555-55'),
('Fernanda Lima', '(71) 97777-3333', 'fernanda.lima@email.com', '666.666.666-66'),
('Lucas Andrade', '(71) 96666-4444', 'lucas.andrade@email.com', '777.777.777-77'),
('Camila Rocha', '(71) 99555-5555', 'camila.rocha@email.com', '888.888.888-88'),
('Ricardo Oliveira', '(71) 99444-6666', 'ricardo.oliveira@email.com', '999.999.999-99'),
('Patrícia Costa', '(71) 99333-7777', 'patricia.costa@email.com', '111.222.333-44'),
('Thiago Nascimento', '(71) 99222-8888', 'thiago.nascimento@email.com', '222.333.444-55');

-- 2. Vehicles 
INSERT INTO vehicle (id_client, license_plate, model, brand, year, type) VALUES
(1, 'ABC-1234', 'Uno Vivace', 'Fiat', 2015, 'CAR'),
(1, 'DEF-5678', 'Onix LT', 'Chevrolet', 2021, 'CAR'),
(2, 'XYZ-9876', 'Gol G6', 'Volkswagen', 2018, 'CAR'),
(3, 'JKL-4567', 'Accelo 815', 'Mercedes-Benz', 2020, 'TRUCK'),
(4, 'MNO-3210', 'VM 270', 'Volvo', 2019, 'TRUCK'),
(4, 'PQR-6543', 'Delivery 11.180', 'Volkswagen', 2022, 'TRUCK'),
(5, 'STU-7890', 'HB20 Vision', 'Hyundai', 2020, 'CAR'),
(6, 'VWX-1122', 'Corolla XEi', 'Toyota', 2022, 'CAR'),
(7, 'YZA-3344', 'Renegade Longitude', 'Jeep', 2021, 'CAR'),
(8, 'BCD-5566', 'Cargo 2429', 'Ford', 2018, 'TRUCK');

-- 3. Mechanics
INSERT INTO mechanic (name, telephone, speciality) VALUES
('Jorge Santos', '(71) 99111-1001', 'Mecânica Geral e Motor'),
('Carlos Almeida', '(71) 99222-2002', 'Linha Diesel e Caminhões'),
('Pedro Henrique', '(71) 99333-3003', 'Suspensão e Freios');

-- 4. AppUsers 
INSERT INTO app_user (email, password_hash, user_role, active, id_mechanic) VALUES
('admin@autoflow.com.br', '$2a$10$hashExemploAdmin1234567890', 'ADMIN', TRUE, 1),
('jorge.santos@autoflow.com.br', '$2a$10$hashExemploJorge1234567890', 'MECHANIC', TRUE, 2),
('carlos.almeida@autoflow.com.br', '$2a$10$hashExemploCarlos123456789', 'MECHANIC', TRUE, 3),
('pedro.henrique@autoflow.com.br', '$2a$10$hashExemploPedro1234567890', 'MECHANIC', FALSE, 4);

-- 5. Parts 
INSERT INTO part (name, description, quantity_in_stock, cost_price, sale_price) VALUES
('Óleo Sintético 5W30', 'Óleo de motor sintético 1L API SP', 40, 28.00, 48.00),
('Filtro de Óleo', 'Filtro de óleo blindado universal', 25, 15.00, 32.00),
('Jogo de Pastilhas Dianteiras', 'Pastilhas de freio dianteiras de cerâmica', 12, 85.00, 160.00),
('Filtro de Ar Linha Pesada', 'Filtro de ar para motor diesel de caminhão', 8, 95.00, 180.00),
('Amortecedor Dianteiro', 'Amortecedor pressurizado a gás (unidade)', 14, 190.00, 340.00),
('Correia Dentada', 'Correia dentada reforçada para motores flex', 18, 55.00, 110.00),
('Bateria 60Ah', 'Bateria automotiva selada 12V 60Ah', 10, 260.00, 420.00),
('Fluido de Freio DOT 4', 'Frasco 500ml fluido de freio sintético', 30, 18.00, 35.00);

-- 6. Services
INSERT INTO service (name, description, labor_price) VALUES
('Troca de Óleo e Filtro', 'Drenagem completa do óleo do motor e substituição do filtro', 80.00),
('Troca de Pastilhas de Freio', 'Inspeção do sistema e substituição das pastilhas dianteiras', 140.00),
('Revisão Preventiva Diesel', 'Checagem completa de injeção diesel, filtro de ar e fluidos', 320.00),
('Alinhamento e Balanceamento', 'Alinhamento computadorizado 3D e balanceamento das 4 rodas', 120.00),
('Troca de Amortecedores Dianteiros', 'Substituição do par de amortecedores e revisão de batentes', 220.00),
('Troca de Correia Dentada', 'Substituição da correia dentada e tensionador com sincronismo', 250.00);

-- 7. Service Orders 
INSERT INTO service_order (id_vehicle, id_mechanic, opening_date, completion_date, description, status) VALUES
(1, 1, '2026-11-28 08:30:00', '2026-11-28 11:00:00', 'Revisão periódica com troca de óleo e verificação de ruído nos freios', 'COMPLETED'),
(3, 3, '2026-12-01 09:15:00', '2026-12-01 15:30:00', 'Chiado ao frear em baixa velocidade na roda dianteira', 'COMPLETED'),
(7, 1, '2026-12-02 08:00:00', '2026-12-02 12:10:00', 'Troca preventiva da correia dentada e óleo aos 50.000 km', 'COMPLETED'),
(8, 3, '2026-12-02 10:30:00', NULL, 'Instabilidade na suspensão dianteira ao passar em lombadas', 'IN_PROGRESS'),
(4, 2, '2026-12-02 13:00:00', NULL, 'Manutenção preventiva programada de 60.000 km da linha diesel', 'IN_PROGRESS'),
(5, 2, '2026-12-02 14:20:00', NULL, 'Perda de potência em subida e troca de filtro de ar pesado', 'OPEN'),
(2, 1, '2026-12-02 16:00:00', NULL, 'Veículo falhando na partida fria e alinhamento da direção', 'OPEN'),
(9, 3, '2026-11-25 14:00:00', NULL, 'Orçamento para troca de amortecedores cancelado pelo proprietário', 'CANCELLED');

-- 8. ServiceOrderParts 
INSERT INTO service_order_part (id_service_order, id_part, unit_price, unit_cost, quantity) VALUES
(1, 1, 48.00, 28.00, 4),
(1, 2, 32.00, 15.00, 1),
(2, 3, 160.00, 85.00, 1),
(2, 8, 35.00, 18.00, 1),
(3, 6, 110.00, 55.00, 1),
(3, 1, 48.00, 28.00, 4),
(3, 2, 32.00, 15.00, 1),
(4, 5, 340.00, 190.00, 2),
(5, 4, 180.00, 95.00, 1),
(6, 4, 180.00, 95.00, 1),
(7, 7, 420.00, 260.00, 1),
(8, 5, 340.00, 190.00, 2);

-- 9. ServiceOrderServices 
INSERT INTO service_order_service (id_service_order, id_service, labor_price, quantity) VALUES
(1, 1, 80.00, 1),
(2, 2, 140.00, 1),
(3, 6, 250.00, 1),
(3, 1, 80.00, 1),
(4, 5, 220.00, 1),
(4, 4, 120.00, 1),
(5, 3, 320.00, 1),
(6, 3, 320.00, 1),
(7, 4, 120.00, 1),
(8, 5, 220.00, 1);

-- 10. Quotes 
INSERT INTO quote (id_service_order, creation_date, total_amount, status) VALUES
(1, '2026-11-28 08:45:00', 304.00, 'APPROVED'),
(2, '2026-12-01 09:30:00', 335.00, 'APPROVED'),
(3, '2026-12-02 08:20:00', 664.00, 'APPROVED'),
(4, '2026-12-02 10:50:00', 1020.00, 'APPROVED'),
(5, '2026-12-02 13:15:00', 500.00, 'APPROVED'),
(6, '2026-12-02 14:40:00', 500.00, 'PENDING'),
(7, '2026-12-02 16:15:00', 540.00, 'PENDING'),
(8, '2026-11-25 14:20:00', 900.00, 'REJECTED');

-- 11. Payments 
INSERT INTO payment (id_quote, payment_date, amount, payment_method) VALUES
(1, '2026-11-28 11:05:00', 304.00, 'PIX'),
(2, '2026-12-01 15:40:00', 335.00, 'CREDIT_CARD'),
(3, '2026-12-02 12:15:00', 664.00, 'DEBIT_CARD'),
(4, '2026-12-02 11:10:00', 1020.00, 'PIX'); 