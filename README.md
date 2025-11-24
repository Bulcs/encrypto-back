# encrypto-back

Servidor Node.js simples para se conectar/servir o front-end `encrypto-front` e fornecer APIs de hash.

Instalação

1. Entre na pasta `encrypto-back`:

```bash
cd encrypto-back
```

2. Instale dependências:

```bash
npm install
```

Como usar

- Rodar o servidor (usa porta 4000 por padrão):

```bash
npm start
```

- Endpoints úteis:
  - `GET /api/ping` — verifica se o backend está vivo
  - `POST /api/hash` — body JSON `{ "text": "..." }` retorna `{ "hash": "..." }`
  - `POST /api/verify` — body JSON `{ "text": "...", "hash": "..." }` retorna `{ "match": true|false }`

Servir o front-end

1. No projeto `encrypto-front`, gere o build de produção (Vite):

```bash
cd ../encrypto-front
npm run build
```

2. Volte ao `encrypto-back` e rode o servidor. O servidor servirá os arquivos em `encrypto-front/dist` automaticamente.

Observações

- Se estiver desenvolvendo localmente com o Vite dev server, mantenha o front rodando separadamente (`npm run dev` em `encrypto-front`) e faça requisições ao backend em `http://localhost:4000`.
