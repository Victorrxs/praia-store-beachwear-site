/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./script.js"],
  theme: {
    extend: {
      colors: {
        // Ocean & Gold Design System - Náutica de Luxo
        // Fundos e Base
        'ocean-mist': '#f4f8fb',      // Branco com toque azul - fundo principal
        'ocean-soft': '#e2e9f0',      // Azul acinzentado claro - transições
        
        // Texto e Estrutura
        'ocean-deep': '#0f2a3f',      // Azul marinho profundo - títulos e textos
        'muted-blue': '#64748b',      // Azul acinzentado médio - textos de apoio
        
        // Destaque e Luxo
        'noble-gold': '#c5a065',      // Dourado fosco - acentos e CTAs
      }
    },
  },
  plugins: [],
}
