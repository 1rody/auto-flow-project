-- DDL - Sistema de Gestão de Oficina Mecânica (Oficina do Seu Jorge - 3FN)

DROP TABLE IF EXISTS faturamento CASCADE;
DROP TABLE IF EXISTS os_peca CASCADE;
DROP TABLE IF EXISTS os_servico CASCADE;
DROP TABLE IF EXISTS ordem_servico CASCADE;
DROP TABLE IF EXISTS peca CASCADE;
DROP TABLE IF EXISTS mecanico CASCADE;
DROP TABLE IF EXISTS veiculo CASCADE;
DROP TABLE IF EXISTS cliente CASCADE;

CREATE TABLE cliente (
    id_cliente SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL
);

CREATE TABLE veiculo (
    id_veiculo SERIAL PRIMARY KEY,
    id_cliente INT NOT NULL,
    placa VARCHAR(10) NOT NULL UNIQUE,
    marca VARCHAR(50) NOT NULL,
    modelo VARCHAR(50) NOT NULL,
    ano INT NOT NULL CHECK (ano >= 1900),
    CONSTRAINT fk_veiculo_cliente FOREIGN KEY (id_cliente)
        REFERENCES cliente(id_cliente) ON DELETE RESTRICT
);

CREATE TABLE mecanico (
    id_mecanico SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    cpf VARCHAR(14) NOT NULL UNIQUE,
    especialidade VARCHAR(60) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    login VARCHAR(50) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL
);

CREATE TABLE peca (
    id_peca SERIAL PRIMARY KEY,
    codigo VARCHAR(50) NOT NULL UNIQUE,
    descricao VARCHAR(120) NOT NULL,
    preco NUMERIC(10,2) NOT NULL CHECK (preco >= 0),
    estoque INT NOT NULL DEFAULT 0 CHECK (estoque >= 0)
);

CREATE TABLE ordem_servico (
    id_os SERIAL PRIMARY KEY,
    id_veiculo INT NOT NULL,
    id_mecanico INT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ABERTA'
        CHECK (status IN ('ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA')),
    data_abertura TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    data_conclusao TIMESTAMP,
    descricao_diagnostico TEXT NOT NULL,
    CONSTRAINT fk_os_veiculo FOREIGN KEY (id_veiculo)
        REFERENCES veiculo(id_veiculo) ON DELETE RESTRICT,
    CONSTRAINT fk_os_mecanico FOREIGN KEY (id_mecanico)
        REFERENCES mecanico(id_mecanico) ON DELETE RESTRICT
);

CREATE TABLE os_servico (
    id_os_servico SERIAL PRIMARY KEY,
    id_os INT NOT NULL,
    descricao_servico VARCHAR(150) NOT NULL,
    valor_mao_obra NUMERIC(10,2) NOT NULL CHECK (valor_mao_obra >= 0),
    CONSTRAINT fk_os_servico_os FOREIGN KEY (id_os)
        REFERENCES ordem_servico(id_os) ON DELETE CASCADE
);

CREATE TABLE os_peca (
    id_os_peca SERIAL PRIMARY KEY,
    id_os INT NOT NULL,
    id_peca INT NOT NULL,
    quantidade INT NOT NULL CHECK (quantidade > 0),
    valor_unitario NUMERIC(10,2) NOT NULL CHECK (valor_unitario >= 0),
    CONSTRAINT fk_os_peca_os FOREIGN KEY (id_os)
        REFERENCES ordem_servico(id_os) ON DELETE CASCADE,
    CONSTRAINT fk_os_peca_peca FOREIGN KEY (id_peca)
        REFERENCES peca(id_peca) ON DELETE RESTRICT
);

CREATE TABLE faturamento (
    id_faturamento SERIAL PRIMARY KEY,
    id_os INT NOT NULL UNIQUE,
    forma_pagamento VARCHAR(30) NOT NULL
        CHECK (forma_pagamento IN ('PIX', 'DINHEIRO', 'CARTAO_CREDITO', 'CARTAO_DEBITO')),
    valor_final NUMERIC(10,2) NOT NULL CHECK (valor_final >= 0),
    data_faturamento DATE NOT NULL DEFAULT CURRENT_DATE,
    CONSTRAINT fk_faturamento_os FOREIGN KEY (id_os)
        REFERENCES ordem_servico(id_os) ON DELETE RESTRICT
);