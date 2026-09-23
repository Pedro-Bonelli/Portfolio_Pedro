# Pedro Bonelli — portfólio e plataforma de eventos

Aplicação React/TypeScript com duas áreas na mesma base: o portfólio pessoal em `/` e uma plataforma de eventos em `/platform`, com autenticação, inscrições e painel em `/dashboard`. Usa Vite, Tailwind CSS e integração Supabase.

## Estrutura

- `src/pages/Portfolio.tsx`: portfólio pessoal.
- `src/App.tsx`: rotas públicas e do painel.
- `supabase/`: backend e migrações.
- `package.json`: dependências e scripts.

## Como executar

Requisitos: Node.js e npm.

```bash
git clone https://github.com/Pedro-Bonelli/Portfolio_Pedro.git
cd Portfolio_Pedro
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite. Para conferir a compilação, execute `npm run build`.

## Observações

`src/pages/Portfolio.tsx` implementa o portfólio; `src/App.tsx` define as rotas. O projeto contém `.env` e `.env.development` versionados: revise esses arquivos e seus acessos antes de compartilhar ou publicar. Não copie valores de ambiente para o README. Recursos conectados dependem de configuração válida do Supabase.

Scripts adicionais: `npm run test` (Vitest), `npm run lint` (ESLint). A rota `/platform` e o painel são parte do código atual, embora a página inicial seja o portfólio.
