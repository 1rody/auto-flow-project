-- Execute depois de DDL_AutoFlow.sql e DML_AutoFlow.sql.
-- Confere os dados básicos de demonstração e os vínculos de login.

SELECT 'client' AS tabela, COUNT(*) AS registros FROM client
UNION ALL SELECT 'vehicle', COUNT(*) FROM vehicle
UNION ALL SELECT 'mechanic', COUNT(*) FROM mechanic
UNION ALL SELECT 'app_user', COUNT(*) FROM app_user
UNION ALL SELECT 'part', COUNT(*) FROM part
UNION ALL SELECT 'service', COUNT(*) FROM service
UNION ALL SELECT 'service_order', COUNT(*) FROM service_order
UNION ALL SELECT 'quote', COUNT(*) FROM quote
UNION ALL SELECT 'payment', COUNT(*) FROM payment
ORDER BY tabela;

-- O administrador deve ter id_mechanic nulo; cada mecânico deve apontar
-- para o respectivo registro da tabela mechanic.
SELECT
    u.email,
    u.user_role,
    u.active,
    u.id_mechanic,
    m.name AS mechanic_name,
    CASE
        WHEN u.user_role = 'ADMIN' AND u.id_mechanic IS NULL THEN 'OK'
        WHEN u.user_role = 'MECHANIC' AND m.id_mechanic IS NOT NULL THEN 'OK'
        ELSE 'VERIFICAR'
    END AS validacao_vinculo,
    CASE WHEN u.password_hash LIKE '$2a$%' THEN 'BCrypt' ELSE 'VERIFICAR HASH' END AS tipo_hash
FROM app_user u
LEFT JOIN mechanic m ON m.id_mechanic = u.id_mechanic
ORDER BY u.user_role, u.email;
