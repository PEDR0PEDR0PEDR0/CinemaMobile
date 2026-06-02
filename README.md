# CineApp

Aplicação fullstack para venda de ingressos de cinema e produtos de bomboniere. O sistema inclui front mobile, API backend e integração com banco de dados.

## Funcionalidades principais

* Autenticação JWT para usuários.
* Listagem de filmes, sessões e salas.
* Compra de ingressos e combos de snacks.
* Carrinho local com integração de ingressos e lanches.
* Histórico de pedidos para usuários logados.

## Tecnologias

### Mobile
* React Native
* Expo
* TypeScript
* Axios
* AsyncStorage

### Backend
* NestJS
* Prisma ORM
* PostgreSQL
* Swagger

## Como rodar localmente

### Pré-requisitos
* Node.js
* PostgreSQL
* Expo Go ou emulador móvel

### Backend
```bash
cd backend
npm install
# Crie .env com DATABASE_URL apontando para seu banco PostgreSQL
# Exemplo: DATABASE_URL="postgresql://usuario:senha@localhost:5432/cinema"
# 3. Gere o Prisma Client 
npx prisma generate
npx prisma migrate dev
npm run start:dev
```

### Mobile
```bash
cd mobile
npm install
# Atualize a baseURL em src/services/api.ts para o IP da sua máquina
npx expo start
```

Após iniciar o Expo, use o app Expo Go ou o emulador para abrir o projeto.

## Estrutura do banco

O banco inclui entidades para usuários, perfis, endereços, filmes, gêneros, salas, sessões, ingressos, combos e pedidos.
