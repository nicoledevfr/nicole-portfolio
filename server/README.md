# API do Portfolio

API Express com PostgreSQL e TypeORM para gerenciar os projetos exibidos no frontend.

## Executar

```bash
npm install
npm run dev
```

O servidor fica disponivel em `http://localhost:8888`.

## Variaveis de ambiente

Crie um arquivo `.env` com `PORT`, `FRONTEND_URL`, `NODE_ENV`, os dados `DB_*` e uma `ADMIN_API_KEY` aleatoria com pelo menos 32 bytes. Gere uma chave com:

```bash
node --input-type=module -e "import { randomBytes } from 'node:crypto'; console.log(randomBytes(32).toString('hex'))"
```

Mantenha essa chave somente no ambiente do servidor. As rotas `POST` e `DELETE` exigem `Authorization: Bearer <ADMIN_API_KEY>`; `GET /api/projetos` permanece publico para o portfolio.

Consulte o [README principal](../README.md) para o exemplo completo.

## Endpoints

| Metodo | Rota |
| --- | --- |
| GET | `/health` |
| GET | `/api/projetos` |
| POST | `/api/projetos` |
| DELETE | `/api/projetos/:id` |

## Testes

```bash
npm test
```
