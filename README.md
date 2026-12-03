# AutoFlow — Sistema de gerenciamento de oficina

Projeto acadêmico desenvolvido em Java, Jakarta Servlet, PostgreSQL, HTML, CSS e JavaScript.

## Requisitos

- JDK 25 (o projeto está configurado para compilação com Java 25)
- Apache Tomcat 11
- PostgreSQL 15 ou superior
- Maven 3.9 ou superior (ou suporte Maven integrado da IntelliJ IDEA)

## 1. Criar o banco de dados

Crie um banco chamado `AutoFlowBD` no PostgreSQL. Execute os scripts nesta ordem, pelo pgAdmin ou `psql`:

1. `database/DDL/DDL_AutoFlow.sql` — cria as tabelas e índices. **Atenção:** este script remove as tabelas existentes antes de recriá-las.
2. `database/DML/DML_AutoFlow.sql` — insere os dados de demonstração, incluindo usuários e ordens.
3. `database/DQL/DQL_AutoFlow.sql` — consultas de demonstração.

Execute o DDL apenas em um banco de desenvolvimento/avaliação, pois ele apaga os dados anteriores das tabelas AutoFlow.

## 2. Configurar a conexão

Copie `.env.example` para `.env` na raiz do projeto e configure as credenciais locais:

```properties
DB_URL=jdbc:postgresql://localhost:5432/AutoFlowBD
DB_USER=postgres
DB_PASSWORD=sua_senha_local
```

O arquivo `.env` é ignorado pelo Git e não deve ser enviado ao repositório. Não compartilhe credenciais reais.

## 3. Compilar e implantar

Na IntelliJ IDEA, abra o projeto como Maven e execute `clean` e `package` no painel Maven. O WAR será gerado em `target/AutoFlow-1.0-SNAPSHOT.war`.

Copie o WAR para `TOMCAT_HOME/webapps/` e inicie o Tomcat 11. O contexto padrão será:

`http://localhost:8080/AutoFlow-1.0-SNAPSHOT/`

Abra essa URL no navegador. A tela de login está em `index.html`.

O arquivo `start-tomcat.bat` pode ser usado no Windows. Na primeira execução, informe o caminho do JDK, o caminho do Tomcat e as credenciais do PostgreSQL. Também é possível definir as variáveis de ambiente antes de executá-lo.

## 4. Usuários de demonstração

O DML cria os seguintes usuários, todos com a senha temporária `AutoFlow@123`:

| Perfil | E-mail |
|---|---|
| Administrador | `admin@autoflow.com.br` |
| Mecânico | `jorge.santos@autoflow.com.br` |
| Mecânico | `carlos.almeida@autoflow.com.br` |
| Mecânico | `pedro.henrique@autoflow.com.br` |

As senhas são armazenadas como hashes BCrypt. Troque a senha padrão antes de qualquer utilização fora do ambiente acadêmico.

## Funcionalidades integradas

- Autenticação por sessão e logout.
- Cadastro, edição e listagem de clientes.
- Cadastro, edição e listagem de mecânicos.
- Cadastro, edição e listagem de peças e estoque.
- Cadastro e consulta de veículos.
- Abertura e atualização de ordens de serviço.
- Orçamentos vinculados às ordens e consulta de pagamentos.
- Dashboard calculado a partir dos registros do banco.

## Observações do modelo

- O cadastro de funcionários foi limitado a mecânicos, conforme o modelo relacional (`mechanic`).
- O esquema atual não possui coluna de CPF para mecânico, categoria de peça, prazo de serviço ou custo da mão de obra. A interface não deve tratar esses dados como campos persistidos do banco.
- A margem exibida no dashboard é uma estimativa: o esquema registra custo das peças, mas não registra custo interno da mão de obra.
- Ordens concluídas não devem ser removidas. Ordens recusadas são preservadas como `CANCELLED` para manter o histórico.

## Estrutura

- `database/`: DDL, DML, DQL e diagrama.
- `src/main/java/`: modelos, DAOs, controllers, serviços e configuração do banco.
- `src/main/webapp/`: páginas, estilos, scripts e ícones.
