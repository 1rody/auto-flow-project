
-- REQUISITO 1: Ordens de serviço abertas, em andamento e concluídas
SELECT
    so.id_service_order AS numero_os,
    so.status,
    so.opening_date AS data_abertura,
    so.completion_date AS data_conclusao,
    c.name AS cliente,
    v.license_plate AS placa,
    v.model AS veiculo,
    m.name AS mecanico,
    so.description AS diagnostico
FROM service_order so
INNER JOIN vehicle v ON v.id_vehicle = so.id_vehicle
INNER JOIN client c ON c.id_client = v.id_client
INNER JOIN mechanic m ON m.id_mechanic = so.id_mechanic
WHERE so.status IN ('OPEN', 'IN_PROGRESS', 'COMPLETED')
ORDER BY so.status, so.opening_date DESC;

-- REQUISITO 2A: Clientes cadastrados e seus respectivos veículos
SELECT
    c.id_client,
    c.name AS cliente,
    c.cpf,
    c.telephone AS telefone,
    v.license_plate AS placa,
    v.brand AS marca,
    v.model AS modelo,
    v.year AS ano,
    v.type AS tipo
FROM client c
LEFT JOIN vehicle v ON v.id_client = c.id_client
ORDER BY c.name;

-- REQUISITO 2B: Mecânicos/técnicos cadastrados (e seus acessos no sistema)
SELECT
    m.id_mechanic,
    m.name AS mecanico,
    m.telephone AS telefone,
    m.speciality AS especialidade,
    u.email AS login_sistema,
    u.active AS acesso_ativo
FROM mechanic m
LEFT JOIN app_user u ON u.id_mechanic = m.id_mechanic
ORDER BY m.name;

-- REQUISITO 3.1: Detalhamento da OS - Serviços realizados e mão de obra aplicada
SELECT
    so.id_service_order AS numero_os,
    v.license_plate AS placa,
    s.name AS servico_realizado,
    sos.quantity AS qtd,
    sos.labor_price AS mao_de_obra_unitaria,
    (sos.quantity * sos.labor_price) AS subtotal_mao_de_obra
FROM service_order so
INNER JOIN vehicle v ON v.id_vehicle = so.id_vehicle
INNER JOIN service_order_service sos ON sos.id_service_order = so.id_service_order
INNER JOIN service s ON s.id_service = sos.id_service
ORDER BY so.id_service_order;

-- REQUISITO 3.2: Detalhamento da OS - Peças utilizadas e orçamento/valor final
SELECT
    so.id_service_order AS numero_os,
    v.license_plate AS placa,
    p.name AS peca_utilizada,
    sop.quantity AS qtd,
    sop.unit_price AS preco_unitario,
    (sop.quantity * sop.unit_price) AS subtotal_peca,
    q.status AS status_orcamento,
    q.total_amount AS valor_final_orcamento
FROM service_order so
INNER JOIN vehicle v ON v.id_vehicle = so.id_vehicle
INNER JOIN service_order_part sop ON sop.id_service_order = so.id_service_order
INNER JOIN part p ON p.id_part = sop.id_part
INNER JOIN quote q ON q.id_service_order = so.id_service_order
ORDER BY so.id_service_order;

-- REQUISITO 4: Lista de todas as ordens de serviço faturadas no respectivo mês
SELECT
    so.id_service_order AS numero_os,
    c.name AS cliente,
    v.license_plate AS placa,
    pay.payment_date AS data_faturamento,
    pay.payment_method AS forma_pagamento,
    pay.amount AS valor_faturado
FROM payment pay
INNER JOIN quote q ON q.id_quote = pay.id_quote
INNER JOIN service_order so ON so.id_service_order = q.id_service_order
INNER JOIN vehicle v ON v.id_vehicle = so.id_vehicle
INNER JOIN client c ON c.id_client = v.id_client
WHERE EXTRACT(MONTH FROM pay.payment_date) = 11
  AND EXTRACT(YEAR FROM pay.payment_date) = 2026
ORDER BY pay.payment_date DESC;