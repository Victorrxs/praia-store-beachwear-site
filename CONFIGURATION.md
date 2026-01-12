# ⚙️ Configuração do Projeto

## 📞 Número WhatsApp

O número do WhatsApp para receber pedidos está configurado em:
- **Arquivo principal**: `script.js` (linha ~118)
- **Constante**: `WHATSAPP_NUMBER`
- **Valor atual**: `'5581996992616'`

### Como alterar:

1. Abra o arquivo `script.js`
2. Localize a constante `WHATSAPP_NUMBER`
3. Substitua pelo seu número no formato: `'55DDNNNNNNNNN'`
   - `55`: Código do Brasil
   - `DD`: DDD da região
   - `NNNNNNNNN`: Número com 9 dígitos

**Exemplo:**
```javascript
// Para +55 (11) 98765-4321:
const WHATSAPP_NUMBER = '5511987654321';
```

## 🎨 Cores do Site

As cores principais do site estão definidas no Design System:

```css
--primary: #FF8C00          /* Laranja principal */
--bege-claro: #E8CEAA       /* Bege suave */
--cinza-grafite: #2C2C2D    /* Cinza escuro */
--verde-claro: #EAF3EA      /* Verde menta */
--cinza-areia: #A19D91      /* Cinza neutro */
```

Para alterar as cores, edite o arquivo CSS principal onde as variáveis CSS estão definidas.

## 🔑 Variáveis de Ambiente (Opcional)

Se você planeja usar APIs ou serviços que requerem chaves:

1. Copie o arquivo de exemplo:
   ```bash
   cp .env.example .env
   ```

2. Edite o `.env` e adicione suas chaves:
   ```env
   GEMINI_API_KEY=sua_chave_aqui
   ```

3. O arquivo `.env` nunca será commitado (está no .gitignore)

## 📝 Textos e Conteúdo

Os textos do site estão diretamente nos arquivos HTML:
- `index.html` - Página principal
- `biquinis.html` - Página de biquínis
- `maios.html` - Página de maiôs
- `vestidos.html` - Página de vestidos
- `infantil.html` - Página infantil

### Editando textos:

1. Abra o arquivo HTML desejado
2. Localize o texto que deseja alterar
3. Edite e salve
4. Teste no navegador

## 🖼️ Imagens

As imagens estão organizadas na pasta `assets/images/`:

```
assets/images/
├── hero/              # Banner principal (desktop/tablet/mobile)
├── categories/        # Banners de categorias
├── lancamentos/       # Produtos em destaque
├── lifestyle/         # Fotos de estilo de vida
└── products/          # Produtos por categoria
    ├── bikinis/
    ├── maios/
    └── vestidos/
```

### Adicionando novas imagens:

1. Coloque a imagem na pasta apropriada
2. Nomeie seguindo o padrão existente
3. Atualize o HTML correspondente

**Recomendações:**
- Formato: JPG para fotos, PNG para transparência
- Tamanho: Otimize antes de adicionar (máx 500KB por imagem)
- Proporção: 3:4 para produtos (ex: 600x800px)

## 🛒 Sistema de SKU

Os SKUs dos produtos são gerados automaticamente:

```bash
# Gerar/atualizar SKUs
python scripts/generate_skus.py

# Visualizar SKUs
python scripts/view_skus.py
```

Os arquivos gerados:
- `products_sku_mapping.json` - Mapeamento completo
- `products_sku_mapping.csv` - Tabela para Excel

## 🚀 Deploy

### GitHub Pages (Gratuito)

1. Push para GitHub
2. Vá para Settings > Pages
3. Selecione branch `main`
4. Pasta: `/ (root)`
5. Clique em Save

Seu site estará disponível em:
```
https://seu-usuario.github.io/corais-maritimus/
```

### Vercel/Netlify (Recomendado)

Ambos oferecem deploy automático e gratuito:

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy
```

## 📱 Responsividade

O site já é totalmente responsivo. Para testar:

1. **No Chrome DevTools:**
   - F12 > Toggle device toolbar
   - Teste diferentes dispositivos

2. **Breakpoints do site:**
   - Mobile Small: < 480px
   - Mobile: 481px - 767px
   - Tablet: 768px - 1023px
   - Desktop: 1024px - 1199px
   - Desktop Large: ≥ 1200px

## 🔧 Desenvolvimento

### Servidor local:
```bash
npm run dev
```

### Build para produção:
```bash
npm run build
```

### Preview do build:
```bash
npm run preview
```

## 📊 Analytics (Opcional)

Para adicionar Google Analytics:

1. Crie uma propriedade no Google Analytics
2. Copie o código de rastreamento
3. Adicione antes do `</head>` em cada HTML:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🐛 Solução de Problemas

### Carrinho não está funcionando:
- Verifique se o localStorage está habilitado no navegador
- Limpe o cache e tente novamente

### WhatsApp não abre:
- Verifique se o `WHATSAPP_NUMBER` está no formato correto
- Teste em um dispositivo com WhatsApp instalado

### Imagens não aparecem:
- Verifique se o caminho está correto
- Certifique-se que a imagem existe na pasta

### Build falha:
- Execute `npm install` novamente
- Verifique erros no console
- Certifique-se que todas as dependências estão instaladas

---

**Última atualização**: Janeiro 2026
