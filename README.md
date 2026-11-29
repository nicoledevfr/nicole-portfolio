# Portfolio | Nicole Cassiano

Portfólio pessoal responsivo com apresentação profissional, galeria de projetos, habilidades, links sociais e formulário de contato em português e inglês.

## Funcionalidades

- Pagina inicial com apresentacao pessoal
- Galeria de projetos com filtro por categoria
- Navegacao entre projetos
- Secao "Sobre mim" e habilidades
- Alternancia de idioma entre portugues e ingles
- Formulario de contato integrado ao EmailJS
- Animacoes com Lenis e Framer Motion
- API REST para cadastrar, listar e remover projetos

## Tecnologias

### Frontend

- React 19
- Vite
- JavaScript
- Tailwind CSS
- i18next
- Axios
- Framer Motion
- Lenis
- EmailJS
- SweetAlert2

### Backend

- Node.js
- Express
- PostgreSQL
- TypeORM
- dotenv
- CORS

## Estrutura

```text
meu-portfolio/
├── client/                 # Aplicacao React
│   ├── public/
│   ├── locales/
│   └── src/
│       ├── componentes/
│       ├── components/
│       ├── pages/
│       └── assets/
├── server/                 # API Express
│   └── src/
│       ├── config/
│       ├── constantes/
│       ├── entidades/
│       ├── middlewares/
│       └── routes/
└── package.json
```

## Pre-requisitos

- Node.js 18 ou superior
- npm
- PostgreSQL
- Conta no EmailJS, caso queira habilitar o envio de mensagens

## Instalacao

Clone o repositorio e instale as dependencias separadamente:

```bash
git clone https://github.com/nicoledevfr/meu-portfolio.git
cd meu-portfolio

npm install --prefix client
npm install --prefix server
```

## Configuracao do banco

Crie um banco PostgreSQL chamado `portfolio_api` ou use o nome que preferir.

Crie o arquivo `server/.env`:

```env
PORT=8888
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=sua_senha
DB_NAME=portfolio_api
DB_LOGGING=false
ADMIN_API_KEY=SUBSTITUA_PELA_CHAVE_HEXADECIMAL_GERADA
```

Gere uma chave administrativa forte com Node.js:

```bash
node --input-type=module -e "import { randomBytes } from 'node:crypto'; console.log(randomBytes(32).toString('hex'))"
```

Mantenha `ADMIN_API_KEY` somente no ambiente do servidor. Nunca coloque essa chave no frontend ou em um repositório público. As rotas `POST` e `DELETE` de projetos exigem essa chave no header `Authorization: Bearer <chave>`.

Crie manualmente a tabela `projetos` usada pela entidade `ProjetoEntity`. O projeto usa `synchronize: false`, portanto o schema nao e criado automaticamente.

Campos esperados:

| Campo | Tipo | Obrigatorio |
| --- | --- | --- |
| id | integer | Sim |
| nome | varchar(100) | Sim |
| imagem | varchar(500) | Sim |
| descricao | text | Sim |
| categoria | varchar(50) | Sim |
| tecnologias | varchar(200) | Sim |
| url_do_projeto | varchar(200) | Sim |
| criado_em | timestamptz | Sim |
| atualizado_em | timestamptz | Sim |

## Configuracao do contato

O formulario usa o EmailJS diretamente no frontend. Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY` no arquivo local `client/.env`. A chave publica do EmailJS pode ser exposta no navegador por design; nao coloque chaves privadas nele. Restrinja os dominios permitidos e configure os limites de envio no painel do EmailJS.

Configure tambem `VITE_API_URL` em `client/.env` (por exemplo, `http://localhost:8888` localmente e a URL publicada da API em producao).

## Executando o projeto

Abra dois terminais.

### Backend

```bash
cd server
npm run dev
```

A API ficara disponivel em `http://localhost:8888`.

### Frontend

```bash
cd client
npm run dev
```

O portfolio ficara disponivel em `http://localhost:5173`.

O frontend usa `VITE_API_URL` para localizar a API; sem essa variavel, usa `http://localhost:8888`.

## API

| Metodo | Rota | Descricao |
| --- | --- | --- |
| GET | `/health` | Verifica se o servidor esta ativo |
| GET | `/api/projetos` | Lista todos os projetos |
| POST | `/api/projetos` | Cadastra um projeto |
| DELETE | `/api/projetos/:id` | Remove um projeto pelo ID |

### Exemplo de cadastro

```bash
curl -X POST http://localhost:8888/api/projetos \
  -H "Authorization: Bearer SUA_ADMIN_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Meu Projeto",
    "imagem": "https://exemplo.com/imagem.jpg",
    "descricao": "Descricao do projeto",
    "categoria": "FullStack",
    "tecnologias": "React, Node.js, PostgreSQL",
    "url_do_projeto": "https://exemplo.com"
  }'
```

Categorias aceitas:

- `Frontend`
- `Back-end`
- `FullStack`

## Scripts

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

```bash
npm run dev
npm test
npm start
```

## Build do frontend

```bash
cd client
npm run build
```

Os arquivos de producao serao gerados em `client/dist/`.

## Autora

Nicole Cassiano

- GitHub: https://github.com/nicoledevfr
- LinkedIn: https://www.linkedin.com/in/nicole-cassiano-dev/
