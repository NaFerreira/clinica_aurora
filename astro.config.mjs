// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages (site de projeto): o site é publicado em
  // https://naferreira.github.io/clinica_aurora/
  // `site` é a origem, `base` é a subpasta do repositório.
  // Sem o `base`, os caminhos absolutos do build (/_astro/...) apontariam
  // para a raiz do domínio e o CSS não carregaria.
  site: 'https://naferreira.github.io',
  base: '/clinica_aurora',

  // A integração do React fica desativada enquanto não houver ilha React:
  // com ela ativa, o build emite um client.js de ~215 KB que nenhuma
  // página referencia. React continua instalado no projeto — para usar,
  // basta descomentar a linha abaixo e importar o componente.
  // integrations: [react()],
  integrations: [],

  // Tailwind CSS
  vite: {
    plugins: [tailwindcss()],
  },

  // Variáveis de ambiente tipadas (astro:env)
  env: {
    schema: {
      // O endereço real vem do .env (que está no .gitignore).
      // O default genérico mantém o build funcionando em qualquer clone.
      CLINIC_ADDRESS: envField.string({
        context: 'client',
        access: 'public',
        default: 'Rua das Acácias, 1234 — Vila Aurora, Barretos — SP',
      }),

      // Chave da Google Maps API. Opcional: sem ela, a seção de mapa
      // exibe um cartão com link direto para o Google Maps.
      GOOGLE_MAPS_API_KEY: envField.string({
        context: 'client',
        access: 'public',
        optional: true,
      }),
    },
  },
});
