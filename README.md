# Supercode — Site institucional

Site comercial e institucional da **Supercode**, o gateway de IA gerenciado que dá às empresas controle total sobre seus modelos e economia com cache inteligente.

Produção: https://supercode.tn1.top

## Stack

- [Astro 5](https://astro.build) — geração de site estático
- [Tailwind CSS](https://tailwindcss.com) — estilização
- Saída 100% estática (HTML/CSS/JS), sem backend

## Desenvolvimento

Requer Node.js 22+.

```bash
npm install       # instala dependências
npm run dev       # servidor de desenvolvimento em http://localhost:4321
npm run build     # gera o site estático em dist/
npm run preview   # serve o build de produção localmente
npx astro check   # checagem de tipos/diagnósticos
```

## Estrutura

```
src/
  config/site.ts        # marca, domínio, navegação (ponto único de configuração)
  layouts/Base.astro    # layout base (head, header, footer, SEO)
  components/            # Header, Footer, Button, CtaBand, Faq
  pages/                 # index, produto, solucoes, precos, seguranca, contato, 404
  styles/global.css     # base Tailwind + classes utilitárias do design system
public/                 # favicon, robots.txt
deploy/                 # vhost nginx de referência
.github/workflows/      # build e deploy automático na VPS
```

Para renomear a marca ou trocar o domínio, edite `src/config/site.ts` e o campo `site` em `astro.config.mjs`.

## Deploy

Deploy automático via GitHub Actions a cada push na branch `main` (build + `rsync` do `dist/` para a VPS). Passo a passo e configuração em [DEPLOY.md](./DEPLOY.md).
