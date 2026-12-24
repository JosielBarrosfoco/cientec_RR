# Site do CIENTEC-RR

Site institucional do Centro de Inovação, Empreendedorismo e Tecnologia de Roraima: https://cientecrr.com.br/

## Desenvolvimento

```bash
npm install --legacy-peer-deps
npm run dev
```

Textos do portfólio, diretoria e contatos ficam em `src/react-app/content/site.ts`. Título, descrição e dados
estruturados para buscadores ficam em `index.html`.

## Build e testes

```bash
npm run lint
VERCEL=1 npm run build:vercel   # gera dist/ e grava o conteúdo da página no HTML (scripts/prerender.js)
npx playwright install chromium # só na primeira vez
npm run test:e2e                # testa dist/ em computador e celular
```

Para testar um endereço publicado: `BASE_URL=https://cientecrr.com.br npm run test:e2e`.

Ao criar uma nova página, inclua a rota em `App.tsx`, no prerender e em `public/sitemap.xml`. Endereços que não
existem respondem com `public/404.html` e status 404.

## Claude Code: MCP e skills

- `.mcp.json` ativa os servidores MCP do Playwright e do Figma. No primeiro uso, rode `/mcp` para entrar na conta do Figma.
- `sh scripts/instalar-skills.sh` instala as skills [Emil Kowalski](https://github.com/emilkowalski/skills),
  [Impeccable](https://github.com/pbakaus/impeccable), [SVG Animation](https://github.com/iart-ai/web-animation-skills)
  e [Taste](https://github.com/Leonxlnx/taste-skill). A Taste inclui
  um hook que roda um script ao fim de cada resposta; revise antes de usar.

## Segurança

- `vercel.json` define a Content-Security-Policy e os demais cabeçalhos. Um serviço externo novo (mapa, vídeo, estatística)
  só funciona depois de liberado ali.
- O GitHub Actions roda testes, `npm audit`, CodeQL e Gitleaks em cada pull request e toda semana.
- Para relatar uma falha, use o contato em `/.well-known/security.txt` (renovar a data `Expires` antes de 23/12/2027).
