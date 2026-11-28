# Clínica Aurora Odontologia

Landing page de uma clínica odontológica **fictícia** em Barretos (SP), criada como projeto de estudo de Astro + Tailwind CSS.

> ⚠️ **Todos os dados são fictícios.** Nome, endereço, telefone, história, números e depoimentos existem apenas para demonstração. Nada aqui representa um serviço real.

## Stack

- [Astro](https://astro.build) 7
- [Tailwind CSS](https://tailwindcss.com) 4 (via plugin `@tailwindcss/vite`)
- TypeScript
- **Sem framework no cliente** — o único JavaScript é o fechamento do menu mobile (~150 bytes)

## Recursos

- Layout responsivo com identidade em verde-petróleo e creme
- Seções: hero, diferenciais, serviços, campanha, história, FAQ, localização e CTA final
- Menu mobile e FAQ construídos com `<details>` nativo do HTML
- SEO: Open Graph, `lang="pt-BR"` e JSON-LD (`Dentist` + `FAQPage`)
- Acessibilidade: skip link, foco visível, contraste WCAG AA verificado e `prefers-reduced-motion`
- Mapa do Google com *fallback* automático quando a chave não está configurada
- Build final: ~15 KB gzip (HTML + CSS)

## Como rodar

```sh
npm install
npm run dev
```

Abre em <http://localhost:4321>.

## Variáveis de ambiente

Crie um arquivo `.env` na raiz (use o `.env.example` como base):

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `CLINIC_ADDRESS` | não | Endereço exibido na página. Possui valor padrão fictício. |
| `GOOGLE_MAPS_API_KEY` | não | Chave da Google Maps Embed API. Sem ela, o mapa vira um link. |

Para exibir o mapa interativo:

1. Ative a **Maps Embed API** no Google Cloud Console
2. Crie uma chave e restrinja por **HTTP referrer**
3. Coloque o valor em `GOOGLE_MAPS_API_KEY`
4. Reinicie o dev server (o Astro não recarrega `.env` em quente)

## Scripts

| Comando | Ação |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Pré-visualiza o build localmente |

## Estrutura

```text
src/
├── components/   # seções da página (Hero, Services, MapSection...)
├── data/         # fonte única de conteúdo (clinic.ts)
├── layouts/      # Layout base: SEO, fontes, skip link
├── pages/        # index.astro
└── styles/       # tokens do Tailwind via @theme
```

O conteúdo da clínica fica todo em `src/data/clinic.ts`. Para trocar textos, serviços ou horários, edite apenas esse arquivo.

## Deploy (GitHub Pages)

O site é publicado automaticamente em <https://naferreira.github.io/clinica_aurora/> a cada push na branch `main`.

1. No repositório, abra **Settings → Pages → Build and deployment** e escolha **GitHub Actions** como *Source*.
2. Em **Settings → Secrets and variables → Actions**, cadastre:
   - **Variables → New repository variable**: `CLINIC_ADDRESS` — endereço exibido na página.
   - **Secrets → New repository secret**: `GOOGLE_MAPS_API_KEY` — chave da Maps Embed API.
3. Faça push na `main` ou dispare o workflow manualmente na aba **Actions**.

O workflow `.github/workflows/deploy.yml` instala as dependências, roda `npm run build` e publica o conteúdo de `dist/`. As opções `site` e `base` em `astro.config.mjs` garantem que CSS e favicons carreguem corretamente na subpasta `/clinica_aurora/`. Variáveis não cadastradas usam os valores padrão de `astro.config.mjs`.

O build também pode ser publicado em Netlify, Vercel ou Cloudflare Pages.

## Autor

Desenvolvido por **Natan Ferreira**.
