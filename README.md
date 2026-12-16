# Pedro Bonelli — Portfólio

Landing page pessoal de Pedro Bonelli — designer e desenvolvedor em formação, criando produtos digitais e experiências web.

Projeto desenvolvido com foco em estética editorial, minimalismo, performance e responsividade na interseção entre design e tecnologia.

## Tecnologias

- **Framework:** React 18
- **Linguagem:** TypeScript
- **Build tool:** Vite
- **Estilização:** Tailwind CSS
- **Animações:** Framer Motion
- **Scroll suave:** Lenis
- **Ícones:** Lucide React

## Como executar

Requisitos: Node.js (v18+) e npm.

```bash
git clone https://github.com/Pedro-Bonelli/Portfolio_Pedro.git
cd Portfolio_Pedro
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite (normalmente `http://localhost:8080/`).

### Scripts disponíveis

- `npm run dev`: Inicia o servidor local de desenvolvimento.
- `npm run build`: Gera o build estático otimizado para produção na pasta `dist/`.
- `npm run preview`: Pré-visualiza o build de produção localmente.
- `npm run lint`: Executa a verificação estática do código com ESLint.

## Estrutura do projeto

- `src/pages/Portfolio.tsx`: Página principal do portfólio (Hero, Trajetória, Projetos, Sobre, Contato).
- `src/components/motion/SmoothScroll.tsx`: Configuração de scroll suave global via Lenis.
- `src/assets/`: Fotografias e mockups originais de projetos.
- `src/index.css`: Design system editorial com variáveis CSS personalizadas.
