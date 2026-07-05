# Take Me To Greece

Uma aplicação web full stack inspirada na Grécia, desenvolvida para praticar conceitos de desenvolvimento web, autenticação de usuários e arquitetura MVC.

## Funcionalidades

- Cadastro de usuários
- Login e autenticação
- Mensagens flash
- Interface responsiva

## Tecnologias utilizadas

- Node.js
- Express.js
- Sequelize
- MySQL
- Bootstrap
- JavaScript

## Conceitos praticados

- Arquitetura MVC
- CRUD
- Autenticação de usuários
- Integração entre frontend e backend
- Organização de código
- Responsividade

## Pré-requisitos

- Node.js
- MySQL
- npm

## Configuração

Antes de iniciar a aplicação, crie um arquivo `.env` na raiz do projeto utilizando como base o arquivo `.env.example`.

Preencha as variáveis de ambiente com as configurações do seu banco de dados.

## Configuração do banco de dados

Crie um banco de dados MySQL utilizando o comando:

```sql
CREATE DATABASE nome_banco
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Após criar o banco, configure as credenciais no arquivo `.env`.

## Instalação

```bash
git clone https://github.com/seu-usuario/take-me-to-greece.git

cd take-me-to-greece

npm install
```

Após configurar o banco de dados e o arquivo `.env`, execute:

```bash
npm start
```

A aplicação estará disponível em:

```text
http://localhost:3000
```

## Objetivo

Este projeto foi desenvolvido para consolidar conhecimentos em desenvolvimento web, explorando a criação de aplicações full stack com foco em organização de código, autenticação de usuários e boas práticas de desenvolvimento.