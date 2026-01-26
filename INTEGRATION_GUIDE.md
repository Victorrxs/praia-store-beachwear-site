# 🎯 Guia de Integração no index.html Existente

## 📝 Passo a Passo para Adicionar o Sistema de Estoque

### ✅ PASSO 1: Adicionar CSS no `<head>`

Localize a seção `<head>` do seu **index.html** e adicione ANTES do fechamento `</head>`:

```html
    <!-- Outros links CSS existentes... -->
    
    <!-- =============================
         SISTEMA DE GESTÃO DE ESTOQUE
         ============================= -->
    <link rel="stylesheet" href="inventory-styles.css">
</head>
```

**Localização no arquivo:** Após as outras folhas de estilo, antes de `</head>`

---

### ✅ PASSO 2: Adicionar Scripts no FINAL do `<body>`

Localize o FINAL do arquivo, ANTES do fechamento `</body>`, e adicione:

```html
    <!-- Script existente do carrinho -->
    <script src="script.js"></script>
    <script src="cart-animation.js"></script>
    
    <!-- =============================
         SISTEMA DE GESTÃO DE ESTOQUE
         Adicionar DEPOIS dos scripts existentes
         ============================= -->
    <script type="module" src="./inventory-types.js"></script>
    <script type="module" src="./inventory-store.js"></script>
    <script type="module" src="./inventory-ui.js"></script>
    <script type="module" src="./inventory-integration.js"></script>
    
    <!-- =============================
         INICIALIZAÇÃO DO SISTEMA
         ============================= -->
    <script type="module">
        console.log('🏪 Sistema de Gestão de Estoque carregado!');
        console.log('📊 Digite "inventoryStore" no console para ver o estado');
        
        // Configurar estoque inicial personalizado (opcional)
        setTimeout(() => {
            // Exemplo: definir estoque específico para alguns produtos
            if (window.inventoryStore) {
                // Descomentar para configurar estoque manualmente:
                // inventoryStore.initializeProduct('b1', 'Biquíni 1', 15);
                // inventoryStore.initializeProduct('m1', 'Maiô 1', 10);
                console.log('✅ Sistema pronto! Estoque carregado do JSON.');
            }
        }, 1000);
    </script>
</body>
</html>
```

**Localização no arquivo:** Antes do fechamento `</body>`, DEPOIS dos scripts existentes

---

### ✅ PASSO 3: Compilar TypeScript

No terminal, execute:

```bash
npm install
npm run build
```

Isso vai compilar os arquivos `.ts` para `.js`

---

### ✅ PASSO 4: Testar o Sistema

1. Abra o **index.html** no navegador
2. Abra o **Console do DevTools** (F12)
3. Você deve ver:
   ```
   🏪 Sistema de Gestão de Estoque carregado!
   📊 Digite "inventoryStore" no console para ver o estado
   ```

4. Digite no console:
   ```javascript
   inventoryStore
   ```
   
   Deve aparecer o objeto do Store com todas as propriedades.

5. **Adicione um produto ao carrinho**
   - O timer deve aparecer mostrando 5:00
   - O contador deve decrementar a cada segundo

6. **Aguarde 1 minuto**
   - O timer deve ficar laranja e começar a pulsar

7. **Clique em "Renovar"**
   - O timer deve voltar para 5:00

---

## 🎨 Customizações Opcionais

### Alterar Cores dos Timers

No arquivo **inventory-styles.css**, localize e altere:

```css
/* LINHA ~30 - Timer normal (azul) */
.reservation-timer {
    color: #0369a1;  /* ALTERE AQUI */
}

/* LINHA ~37 - Timer de aviso (laranja) */
.reservation-timer.timer-warning {
    color: #ea580c;  /* ALTERE AQUI */
}

/* LINHA ~54 - Timer crítico (vermelho) */
.reservation-timer.timer-critical {
    color: #dc2626;  /* ALTERE AQUI */
}
```

### Alterar Tempo de Reserva (TTL)

No arquivo **inventory-store.ts**, localize a linha ~35 e altere:

```typescript
this.config = {
    ttl: 5 * 60 * 1000,           // ALTERE: 5 minutos = 300.000ms
    reaperInterval: 30 * 1000,    // Intervalo de limpeza (30s)
    warningThreshold: 60 * 1000,  // Aviso em 1 minuto
    ...config
};
```

**Exemplos:**
- 3 minutos: `3 * 60 * 1000`
- 10 minutos: `10 * 60 * 1000`
- 15 minutos: `15 * 60 * 1000`

### Alterar Número do WhatsApp

No arquivo **inventory-integration.ts**, localize a linha ~290 e altere:

```javascript
const WHATSAPP_NUMBER = '5581996992616';  // ALTERE AQUI
```

Formato: `código do país + DDD + número` (sem espaços)
- Exemplo Brasil: `5511999999999`

---

## 🔍 Verificando a Integração

### Checklist de Verificação

Execute no console do navegador:

```javascript
// 1. Verificar se o store está disponível
typeof inventoryStore !== 'undefined'  // Deve retornar true

// 2. Verificar produtos cadastrados
inventoryStore.state.products.size > 0  // Deve retornar true

// 3. Adicionar produto de teste
inventoryStore.addToCart('b1', 'Biquíni Teste')

// 4. Ver carrinho
inventoryStore.getCart()  // Deve mostrar 1 item

// 5. Verificar estoque disponível
inventoryStore.getAvailableStock('b1')  // Deve ser < estoque total

// 6. Ver todas as reservas ativas
Array.from(inventoryStore.state.reservations.values())
```

---

## 🚨 Troubleshooting

### ❌ Erro: "Cannot find module"

**Causa:** TypeScript não foi compilado

**Solução:**
```bash
npm install
npm run build
```

### ❌ Erro: "inventoryStore is not defined"

**Causa:** Scripts não carregados como módulos

**Solução:** Certifique-se que os scripts têm `type="module"`:
```html
<script type="module" src="./inventory-integration.js"></script>
```

### ❌ Timers não aparecem

**Causa:** CSS não carregado

**Solução:** Verifique se o CSS está no `<head>`:
```html
<link rel="stylesheet" href="inventory-styles.css">
```

### ❌ "Produto fora de estoque" sempre

**Causa:** Produtos não inicializados com estoque

**Solução:** No console, execute:
```javascript
// Ver produtos cadastrados
inventoryStore.state.products

// Se vazio, inicializar manualmente:
inventoryStore.initializeProduct('b1', 'Biquíni 1', 10);
```

### ❌ Produtos não carregam do JSON

**Causa:** Arquivo `products_sku_mapping.json` não encontrado

**Solução:** 
1. Verifique se o arquivo existe na raiz do projeto
2. Ou desabilite o carregamento do JSON em **inventory-integration.ts**:
```javascript
const INVENTORY_CONFIG = {
    defaultStock: 10,
    loadFromJSON: false  // ALTERE PARA false
};
```

---

## 📊 Visualização do Estado

### Ver Estado Completo no Console

```javascript
// Estado completo
console.table({
    'Produtos cadastrados': inventoryStore.state.products.size,
    'Reservas ativas': inventoryStore.state.reservations.size,
    'Itens no carrinho': inventoryStore.state.cart.length
});

// Ver todos os produtos
inventoryStore.state.products.forEach((product, id) => {
    console.log(`${id}: ${product.name} - Disponível: ${product.availableStock}/${product.totalStock}`);
});

// Ver todas as reservas
inventoryStore.state.reservations.forEach((res, id) => {
    console.log(`Reserva ${id}: Produto ${res.productId}, Expira em: ${new Date(res.expiresAt).toLocaleTimeString()}`);
});
```

---

## 🎬 Ordem de Carregamento Correta

```
1. HTML carregado
2. CSS carregado (inventory-styles.css)
3. Scripts legados (script.js, cart-animation.js)
4. Módulos TypeScript:
   ├── inventory-types.js
   ├── inventory-store.js
   ├── inventory-ui.js
   └── inventory-integration.js (sobrescreve funções globais)
5. Sistema inicializado automaticamente
6. Produtos carregados do JSON
7. Sistema pronto para uso! ✅
```

---

## 🎯 Exemplo de Integração Completa

### index.html (seções relevantes)

```html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <title>Corais Maritimus</title>
    
    <!-- Seus estilos existentes -->
    <link rel="stylesheet" href="index.css">
    
    <!-- ✨ ADICIONAR: Sistema de Estoque -->
    <link rel="stylesheet" href="inventory-styles.css">
</head>
<body>
    <!-- Seu conteúdo HTML existente -->
    
    <!-- Seus scripts existentes -->
    <script src="script.js"></script>
    <script src="cart-animation.js"></script>
    
    <!-- ✨ ADICIONAR: Sistema de Estoque -->
    <script type="module" src="./inventory-types.js"></script>
    <script type="module" src="./inventory-store.js"></script>
    <script type="module" src="./inventory-ui.js"></script>
    <script type="module" src="./inventory-integration.js"></script>
    
    <script type="module">
        console.log('🏪 Sistema de Estoque ativo!');
    </script>
</body>
</html>
```

---

## ✅ Pronto!

O sistema está totalmente integrado e funcional. Todos os botões "Adicionar ao Carrinho" existentes agora criam reservas automaticamente, com timers visuais e gestão de estoque em tempo real.

### Próximos Passos:

1. 🧪 Teste adicionando produtos ao carrinho
2. ⏱️ Observe os timers em ação
3. 🔄 Teste a renovação de reservas
4. ⏰ Deixe uma reserva expirar
5. 📱 Teste o checkout pelo WhatsApp

---

**🎉 Seu e-commerce agora tem um sistema profissional de gestão de estoque!**

Para dúvidas, consulte a **[Documentação Completa](./INVENTORY_SYSTEM_DOCS.md)**
