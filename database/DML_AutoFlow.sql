-- DML - Massa de Dados para Testes e Apresentação

-- 1. Mecânicos (com login e senha para autenticação)
INSERT INTO mecanico (nome, cpf, especialidade, ativo, login, senha) VALUES
('Jorge Silva (Seu Jorge)', '111.111.111-11', 'Mecânica Geral', TRUE, 'jorge', '1234'),
('Carlos Oliveira', '222.222.222-22', 'Motor e Câmbio', TRUE, 'carlos', '1234'),
('Marcos Santos', '333.333.333-33', 'Elétrica e Injeção', FALSE, 'marcos', '1234');

-- 2. Clientes
INSERT INTO cliente (nome, cpf, telefone) VALUES
('Mariana Souza', '444.444.444-44', '(71) 99999-1111'),
('Roberto Mendes', '555.555.555-55', '(71) 98888-2222'),
('Fernanda Lima', '666.666.666-66', '(71) 97777-3333');

-- 3. Veículos
INSERT INTO veiculo (id_cliente, placa, marca, modelo, ano) VALUES
(1, 'ABC-1234', 'Fiat', 'Uno Vivace', 2015),
(2, 'XYZ-9876', 'Volkswagen', 'Gol G6', 2018),
(3, 'JKL-4567', 'Mercedes-Benz', 'Accelo 815', 2020);

-- 4. Peças em Estoque
INSERT INTO peca (codigo, descricao, preco, estoque) VALUES
('PEC-001', 'Filtro de Óleo Motor 1.0/1.4', 35.00, 20),
('PEC-002', 'Jogo Pastilha de Freio Dianteira', 140.00, 12),
('PEC-003', 'Junta do Cárter Original VW', 95.00, 8),
('PEC-004', 'Filtro de Óleo Diesel Caminhão', 110.00, 15),
('PEC-005', 'Lona de Freio Pesada', 145.00, 10);

-- 5. Ordens de Serviço (1 Aberta, 1 Em Andamento, 1 Concluída)
INSERT INTO ordem_servico (id_veiculo, id_mecanico, status, data_abertura, data_conclusao, descricao_diagnostico) VALUES
(1, 1, 'ABERTA', '2026-12-01 08:30:00', NULL, 'Barulho na suspensão dianteira ao passar em lombadas e troca preventiva de filtro.'),
(2, 2, 'EM_ANDAMENTO', '2026-11-30 14:00:00', NULL, 'Vazamento de óleo na junta do cárter e desgaste nas pastilhas dianteiras.'),
(3, 1, 'CONCLUIDA', '2026-11-28 09:00:00', '2026-11-29 17:00:00', 'Revisão completa do sistema de freios a ar e substituição de filtros.');

-- 6. Serviços executados nas OS (Mão de obra)
INSERT INTO os_servico (id_os, descricao_servico, valor_mao_obra) VALUES
(1, 'Avaliação e reaperto de suspensão', 80.00),
(2, 'Troca da junta do cárter', 250.00),
(2, 'Substituição das pastilhas de freio', 120.00),
(3, 'Revisão geral do sistema de freio a ar', 450.00);

-- 7. Peças utilizadas nas OS
INSERT INTO os_peca (id_os, id_peca, quantidade, valor_unitario) VALUES
(1, 1, 1, 35.00),
(2, 3, 1, 95.00),
(2, 2, 1, 140.00),
(3, 4, 2, 110.00),
(3, 5, 4, 145.00);

-- 8. Faturamento (Apenas da OS 3 que está CONCLUIDA)
-- Soma OS 3: R$ 450,00 (serviço) + R$ 220,00 (2 filtros) + R$ 580,00 (4 lonas) = R$ 1.250,00
INSERT INTO faturamento (id_os, forma_pagamento, valor_final, data_faturamento) VALUES
(3, 'PIX', 1250.00, '2026-11-29');