# Farmácia Zela

Website público da Farmácia Zela, com unidades, catálogo informativo e publicações.

## Desenvolvimento

```bash
npm install
cp .env.example .env
npm run dev
```

A aplicação abre em `http://localhost:3000`.

## Base de dados remota

Em produção, configure `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` na Vercel e execute, num ambiente controlado:

```bash
npm run migrate
npm run seed:demo
```

A migração cria o esquema e o seed insere as três unidades confirmadas, além dos registos demo marcados com `is_demo = 1`. Nenhum destes comandos é executado automaticamente durante o deploy.

## Variáveis de ambiente

- `TURSO_DATABASE_URL`: URL da base Turso/libSQL em produção.
- `TURSO_AUTH_TOKEN`: token Turso/libSQL em produção.
- `SHOW_DEMO_DATA`: `true` apenas quando se pretende mostrar dados demonstrativos.
- `PORT`: porta local, por defeito `3000`.

Nunca commitar `.env` ou tokens.

## API pública

- `GET /api/health`
- `GET /api/units`
- `GET /api/units/:slug`
- `GET /api/categories`
- `GET /api/products?search=&category=&page=&limit=`
- `GET /api/products/:slug`
- `GET /api/posts`
- `GET /api/posts/:slug`

As listagens suportam paginação. A primeira versão é somente leitura e não implementa compras.

## Vercel

A Vercel executa `api/index.js` como função serverless. Configurar `TURSO_DATABASE_URL` e `TURSO_AUTH_TOKEN` nas variáveis de ambiente do projecto. A base de dados é remota; o sistema de ficheiros da Vercel não é usado para persistência.
