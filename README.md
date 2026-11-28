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

## Deploy

O build é 100% estático. `npm run build` gera a pasta `dist/`, que pode ser publicada em Netlify, Vercel, Cloudflare Pages ou GitHub Pages sem configuração adicional.

## Autor

Desenvolvido por **Natan Ferreira**.
