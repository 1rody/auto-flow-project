-- DML 

-- 1. Funcionários (CLT e Terceirizado com senha criptografada)
INSERT INTO funcionario (nome, cpf, cargo, tipo_vinculo, cnpj_terceirizado, especialidade, data_admissao, ativo, login, senha) VALUES
('Jorge Silva (Seu Jorge)', '111.111.111-11', 'ADMINISTRADOR', 'CLT', NULL, 'Mecânica Geral', '2020-01-10', TRUE, 'jorge', crypt('1234', gen_salt('bf'))),
('Carlos Oliveira', '222.222.222-22', 'MECANICO', 'CLT', NULL, 'Motor e Câmbio', '2023-05-15', TRUE, 'carlos', crypt('1234', gen_salt('bf'))),
('Marcos Santos', '333.333.333-33', 'MECANICO', 'TERCEIRIZADO', '12.345.678/0001-99', 'Elétrica e Injeção Diesel', '2025-02-01', TRUE, 'marcos', crypt('1234', gen_salt('bf')));

-- 2. Clientes
INSERT INTO cliente (nome, cpf, telefone) VALUES
('Mariana Souza', '444.444.444-44', '(71) 99999-1111'),
('Roberto Mendes', '555.555.555-55', '(71) 98888-2222'),
('Fernanda Lima', '666.666.666-66', '(71) 97777-3333'),
('Lucas Andrade', '777.777.777-77', '(71) 96666-4444');

-- 3. Veículos (Carros populares e Caminhões)
INSERT INTO veiculo (id_cliente, placa, tipo, marca, modelo, ano) VALUES
(1, 'ABC-1234', 'CARRO', 'Fiat', 'Uno Vivace', 2015),
(2, 'XYZ-9876', 'CARRO', 'Volkswagen', 'Gol G6', 2018),
(3, 'JKL-4567', 'CAMINHAO', 'Mercedes-Benz', 'Accelo 815', 2020),
(4, 'MNO-3210', 'CAMINHAO', 'Volvo', 'VM 270', 2019);

-- 4. Peças em Estoque (com custo de compra e preço de venda)
INSERT INTO peca (codigo, descricao, custo, preco, estoque) VALUES
('PEC-001', 'Filtro de Óleo Motor 1.0/1.4', 18.00, 35.00, 20),
('PEC-002', 'Jogo Pastilha de Freio Dianteira', 80.00, 140.00, 11),
('PEC-003', 'Junta do Cárter Original VW', 50.00, 95.00, 7),
('PEC-004', 'Filtro de Óleo Diesel Caminhão', 60.00, 110.00, 13),
('PEC-005', 'Lona de Freio Pesada', 85.00, 145.00, 6);

-- 5. Ordens de Serviço (Inseridas inicialmente em ORCAMENTO para permitir lançar itens)
INSERT INTO ordem_servico (id_veiculo, id_funcionario, status, data_abertura, data_aprovacao, data_conclusao, quilometragem, descricao_diagnostico) VALUES
(1, 1, 'ORCAMENTO', '2026-12-01 08:30:00', NULL, NULL, 94500, 'Barulho na suspensão dianteira ao passar em lombadas e troca de filtro.'),
(2, 2, 'EM_ANDAMENTO', '2026-11-30 14:00:00', '2026-11-30 15:10:00', NULL, 78200, 'Vazamento de óleo na junta do cárter e pastilhas dianteiras gastas.'),
(3, 1, 'ORCAMENTO', '2026-11-28 09:00:00', NULL, NULL, 215000, 'Revisão completa de freios a ar e troca de filtros diesel.'),
(4, 3, 'RECUSADA', '2026-11-25 11:00:00', NULL, NULL, 310000, 'Orçamento para retífica completa do alternador e chicote elétrico.');

-- 6. Serviços / Mão de Obra das OS
INSERT INTO os_servico (id_os, descricao_servico, valor_mao_obra) VALUES
(1, 'Avaliação e reaperto de suspensão dianteira', 80.00),
(2, 'Troca da junta do cárter', 250.00),
(2, 'Substituição das pastilhas de freio', 120.00),
(3, 'Revisão geral do sistema de freio a ar', 450.00),
(4, 'Mão de obra elétrica pesada', 600.00);

-- 7. Peças lançadas nas OS
INSERT INTO os_peca (id_os, id_peca, quantidade, custo_unitario, valor_unitario) VALUES
(1, 1, 1, 18.00, 35.00),
(2, 3, 1, 50.00, 95.00),
(2, 2, 1, 80.00, 140.00),
(3, 4, 2, 60.00, 110.00),
(3, 5, 4, 85.00, 145.00);

-- 8. Concluir a OS 3 e registrar o Faturamento (depois que os itens já foram lançados)
UPDATE ordem_servico
SET status = 'CONCLUIDA',
    data_aprovacao = '2026-11-28 10:00:00',
    data_conclusao = '2026-11-29 17:00:00'
WHERE id_os = 3;

INSERT INTO faturamento (id_os, forma_pagamento, valor_final, data_faturamento) VALUES
(3, 'PIX', 1250.00, '2026-11-29');