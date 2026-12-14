# Arquitectura e identidade visual — Farmácia Zela

## Arquitectura

Website público servido por Express, com HTML/CSS/JavaScript sem frameworks em `public/` e API REST em `/api`. A persistência de produção será Turso/libSQL remoto através de `@libsql/client`; `src/repositories/public.repository.js` isola o fornecedor da base de dados e oferece um fallback local exclusivamente para desenvolvimento sem credenciais. A aplicação não escreve no disco da Vercel.

## Design

A logo fornecida é a referência principal. A direcção escolhida é **Cuidado Vivo**: uma identidade farmacêutica luminosa que combina o azul da confiança com o verde do cuidado, formas curvas e espaços brancos generosos.

- **Princípios:** clareza primeiro; proximidade sem promessas clínicas; confiança verificável; leitura rápida no telemóvel.
- **Paleta:** azul Zela `#0b61a4`, verde Zela `#398a2b`, aqua `#dff5fa`, verde suave `#eaf5e6`, tinta `#123047`, fundo `#f7fbfc`.
- **Layout:** hero assimétrico com painel de contacto, secções em faixas curvas e cartões em grelha leve; as unidades aparecem como pontos de confiança antes do catálogo.
- **Elementos assinatura:** halo azul/verde inspirado no fundo da logo; cruz farmacêutica abstracta; sublinhados em arco nos títulos.
- **Interacção:** botões directos, foco visível, filtros simples e estados vazios explicativos.
- **Animação:** apenas entradas suaves e deslocação mínima; respeitar `prefers-reduced-motion`.
- **Tipografia:** `Nunito Sans` como família principal, com pesos 400/600/800; fallback de sistema para robustez offline.
- **Essência:** informação farmacêutica pública, próxima e verificável para quem precisa de encontrar uma unidade ou orientação editorial rapidamente. Personalidade: cuidadosa, clara, activa.
- **Tom:** directo, caloroso e responsável. Exemplos: “Encontre uma unidade perto de si.” / “Informação clara para cuidar melhor de si.”
- **Logo:** usar sempre a imagem fornecida em `public/assets/logo-farmacia-zela.jpg`, sem redesenhar ou alterar as proporções.
- **Cor proprietária:** verde Zela `#398a2b`.

## Execução

- `src/app.js` monta o Express, rotas API e ficheiros estáticos.
- `api/index.js` exporta a aplicação para a Vercel.
- `server.js` executa localmente com `PORT`.
- `src/repositories/public.repository.js` consulta Turso quando configurado e os dados locais controlados quando não configurado.
- `scripts/migrate.js` e `scripts/seed-demo.js` são operações explícitas, nunca executadas automaticamente no deploy.
