# 🚀 Guia de Instalação Rápida - Sistema de Gestão de Estoque

## ⚡ Instalação Express (5 minutos)

### Passo 1: Adicionar Estilos no HTML

Adicione no `<head>` do seu **index.html** (ou qualquer página HTML):

```html
<!-- Sistema de Gestão de Estoque -->
<link rel="stylesheet" href="inventory-styles.css">
```

### Passo 2: Adicionar Scripts antes do `</body>`

```html
<!-- Sistema de Gestão de Estoque - Carregado como módulos -->
<script type="module" src="./inventory-types.js"></script>
<script type="module" src="./inventory-store.js"></script>
<script type="module" src="./inventory-ui.js"></script>
<script type="module" src="./inventory-integration.js"></script>
```

### Passo 3: Compilar TypeScript (se necessário)

```bash
# Instalar dependências (se ainda não instalou)
npm install

# Compilar os arquivos TypeScript
npm run build

# OU rodar em modo desenvolvimento
npm run dev
```

### Passo 4: Pronto! 🎉

O sistema já está funcionando! Todas as funções do carrinho foram automaticamente atualizadas para usar o sistema de reservas.

---

## 🔧 Configuração Personalizada

### Alterar Tempo de Reserva (TTL)

Edite o arquivo **inventory-store.ts**, linha ~35:

```typescript
this.config = {
    ttl: 5 * 60 * 1000,           // Altere para o tempo desejado
    reaperInterval: 30 * 1000,     // Intervalo de limpeza
    warningThreshold: 60 * 1000,   // Quando mostrar aviso
    ...config
};
```

Tempos em milissegundos:
- 1 minuto = `60 * 1000`
- 5 minutos = `5 * 60 * 1000`
- 10 minutos = `10 * 60 * 1000`

### Alterar Estoque Inicial dos Produtos

Edite o arquivo **inventory-integration.ts**, linha ~17:

```typescript
const INVENTORY_CONFIG = {
    defaultStock: 10,              // Altere para o estoque desejado
    loadFromJSON: true
};
```

### Adicionar Produtos Específicos com Estoque Custom

No seu código JavaScript, após o sistema carregar:

```javascript
// Inicializar produto com estoque específico
inventoryStore.initializeProduct(
    'produto-123',      // ID do produto
    'Nome do Produto',  // Nome
    20,                 // Estoque total
    '/img/produto.jpg'  // Imagem (opcional)
);
```

---

## 📝 Uso no Código Existente

### O sistema sobrescreve automaticamente:

✅ `addToCart()` - Agora cria reservas de estoque  
✅ `removeFromCart()` - Cancela reservas automaticamente  
✅ `renderCartItems()` - Renderiza com timers visuais  
✅ `getCart()` - Retorna carrinho com informações de reserva

### Não precisa alterar nada no código existente!

Seus botões "Adicionar ao Carrinho" continuam funcionando normalmente:

```html
<button class="add-to-cart-btn" 
        data-id="b1" 
        data-name="Biquíni Tropical">
    Adicionar ao Carrinho
</button>
```

---

## 🧪 Testar o Sistema

### 1. Teste Básico de Reserva

```javascript
// No console do navegador:
inventoryStore.initializeProduct('test-1', 'Produto Teste', 5);
inventoryStore.addToCart('test-1', 'Produto Teste');
console.log(inventoryStore.getCart());
```

### 2. Verificar Estoque

```javascript
// Verificar estoque disponível
inventoryStore.getAvailableStock('b1');  // Retorna número disponível
```

### 3. Simular Expiração (para debug)

```javascript
// Forçar reconciliação de reservas expiradas
inventoryStore.reconcileExpiredReservations();
```

---

## 🎨 Personalizar Visual

### Cores dos Timers

Edite **inventory-styles.css**:

```css
/* Timer normal */
.reservation-timer {
    color: #0369a1;  /* Sua cor */
}

/* Timer de aviso (< 1 min) */
.reservation-timer.timer-warning {
    color: #ea580c;  /* Sua cor */
}

/* Timer crítico (< 30 seg) */
.reservation-timer.timer-critical {
    color: #dc2626;  /* Sua cor */
}
```

### Toasts (Notificações)

```css
/* Toast de sucesso */
.inventory-toast.toast-success {
    border-left-color: #22c55e;  /* Sua cor */
}

/* Toast de erro */
.inventory-toast.toast-error {
    border-left-color: #ef4444;  /* Sua cor */
}
```

---

## 📱 Integração com WhatsApp

O sistema já está integrado! Quando o usuário clicar em "Finalizar pelo WhatsApp":

1. ✅ Valida que não há itens expirados
2. ✅ Completa todas as reservas (transforma em pedido)
3. ✅ Gera mensagem formatada com SKUs
4. ✅ Abre WhatsApp Web/App
5. ✅ Limpa o carrinho

### Personalizar Número do WhatsApp

Edite **inventory-integration.ts**, linha ~290:

```javascript
const WHATSAPP_NUMBER = '5581996992616';  // Seu número com DDI+DDD
```

---

## 🐛 Troubleshooting

### ❌ "inventoryStore is not defined"

**Solução:** Certifique-se de que os scripts estão carregados como `type="module"`:

```html
<script type="module" src="./inventory-integration.js"></script>
```

### ❌ Timers não aparecem

**Solução:** Verifique se o CSS foi carregado:

```html
<link rel="stylesheet" href="inventory-styles.css">
```

### ❌ Produtos sempre "fora de estoque"

**Solução:** Inicialize o estoque dos produtos:

```javascript
// Verificar no console:
inventoryStore.getProduct('b1');

// Se retornar undefined, inicialize:
inventoryStore.initializeProduct('b1', 'Biquíni 1', 10);
```

### ❌ Build do TypeScript falha

**Solução:** Instale dependências:

```bash
npm install --save-dev typescript vite
npm run build
```

---

## 📊 Monitoramento em Produção

### Ver Estado do Sistema

```javascript
// Estado completo
inventoryStore

// Produtos cadastrados
inventoryStore.state.products

// Reservas ativas
inventoryStore.state.reservations

// Carrinho atual
inventoryStore.getCart()

// Configuração
inventoryStore.getConfig()
```

### Logs Importantes

Procure no console por:
- `🚀 Inicializando Sistema de Gestão de Estoque...`
- `✅ Reserva criada:` - Nova reserva
- `⏰ Reserva expirada:` - Estoque devolvido
- `🗑️ X reserva(s) expirada(s)` - Reaper funcionando

---

## 🔄 Atualização de Estoque Manual

### Adicionar Estoque

```javascript
// Adicionar mais unidades a um produto existente
const produto = inventoryStore.getProduct('b1');
if (produto) {
    produto.totalStock += 10;      // Adicionar 10 unidades
    produto.availableStock += 10;  // Também disponível
}
```

### Resetar Sistema

```javascript
// Limpar todas as reservas e devolver estoque
inventoryStore.clearCart();

// Recarregar a página para estado limpo
location.reload();
```

---

## 📞 Suporte

### Documentação Completa
Veja **INVENTORY_SYSTEM_DOCS.md** para documentação detalhada.

### Exemplo Funcional
Abra **inventory-example.html** no navegador para ver um exemplo completo funcionando.

### Debug no Console

```javascript
// Estado global disponível:
window.inventoryStore      // Store principal
window.cartTimerManager    // Gerenciador de timers

// Métodos úteis:
inventoryStore.getProduct('id')
inventoryStore.getAvailableStock('id')
inventoryStore.getCart()
inventoryStore.renewReservation('reservationId')
```

---

## ✅ Checklist de Instalação

- [ ] Arquivos TypeScript copiados para o projeto
- [ ] CSS incluído no HTML (`inventory-styles.css`)
- [ ] Scripts incluídos no HTML (type="module")
- [ ] TypeScript compilado (`npm run build`)
- [ ] Produtos inicializados com estoque
- [ ] Número do WhatsApp configurado
- [ ] Testado em navegador
- [ ] Console sem erros
- [ ] Timers funcionando
- [ ] Reservas criadas ao adicionar no carrinho
- [ ] Checkout enviando para WhatsApp

---

**🎉 Sistema Pronto para Produção!**

O sistema está totalmente funcional e integrado com seu carrinho existente. Todos os recursos de reserva temporária, timers e gestão de estoque estão ativos.
