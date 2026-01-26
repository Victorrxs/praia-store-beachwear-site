# Sistema de Gestão de Estoque com Reserva Temporária (TTL Hold Pattern)

## 📋 Visão Geral

Este sistema implementa um padrão **Reserve-then-Commit** com expiração baseada em TTL (Time-To-Live) para gerenciar o estoque de produtos em tempo real, prevenindo overselling (venda acima do estoque disponível) e garantindo integridade dos dados.

## 🏗️ Arquitetura

### Padrão Implementado: Reserve-then-Commit

```
Usuário Adiciona Item → Reserva Criada (TTL: 5 min) → Estoque Decrementado
                                    ↓
                              Timer Iniciado
                                    ↓
                         ┌─────────┴─────────┐
                         ↓                    ↓
                    Checkout              Expiração
                         ↓                    ↓
                  Reserva Completada    Estoque Devolvido
                  (Pedido Criado)       (Reserva Expirada)
```

### Componentes Principais

1. **inventory-types.ts** - Definições de tipos TypeScript
2. **inventory-store.ts** - Store global (Single Source of Truth)
3. **inventory-ui.ts** - Componentes de UI e timers
4. **inventory-integration.ts** - Integração com carrinho existente
5. **inventory-styles.css** - Estilos e animações

## 📦 Estruturas de Dados

### Product Entity
```typescript
interface Product {
    id: string;                    // SKU do produto
    name: string;                  // Nome do produto
    imageSrc?: string;             // URL da imagem
    totalStock: number;            // Estoque físico total
    availableStock: number;        // Estoque lógico (total - reservas)
}
```

### Reservation Entity
```typescript
interface Reservation {
    reservationId: string;         // UUID v4
    productId: string;             // FK para Product
    sessionId: string;             // ID da sessão do usuário
    quantity: number;              // Quantidade reservada
    createdAt: string;             // Timestamp ISO 8601
    expiresAt: string;             // createdAt + TTL
    status: ReservationStatus;     // ACTIVE | EXPIRED | COMPLETED
}
```

### Cart Item
```typescript
interface CartItem {
    id: string;                    // Product ID
    name: string;                  // Nome do produto
    imageSrc?: string;             // URL da imagem
    quantity: number;              // Quantidade
    reservationId?: string;        // ID da reserva associada
    expiresAt?: string;            // Timestamp de expiração
    isExpired?: boolean;           // Flag de item expirado
}
```

## 🔄 Fluxo de Operações

### 1. Adicionar ao Carrinho

```javascript
// O usuário clica em "Adicionar ao Carrinho"
inventoryStore.addToCart(productId, productName, imageSrc);

// Internamente:
// 1. Verifica se há estoque disponível
// 2. Cria uma reserva com TTL de 5 minutos
// 3. Decrementa availableStock
// 4. Adiciona item ao carrinho com informação da reserva
// 5. Inicia countdown timer na UI
```

### 2. Reserva Ativa (Countdown)

```javascript
// Timer visual mostra tempo restante
// Estados do timer:
// - Normal: azul (> 1 minuto)
// - Warning: laranja com pulso (< 1 minuto)
// - Critical: vermelho pulsante (< 30 segundos)
// - Expired: "EXPIRADO" com item em grayscale
```

### 3. Renovação de Reserva

```javascript
// Usuário clica em "Renovar" (+5 minutos)
inventoryStore.renewReservation(reservationId);

// Internamente:
// 1. Verifica se a reserva ainda existe e está ativa
// 2. Atualiza expiresAt para now + TTL
// 3. Reinicia o timer na UI
```

### 4. Expiração Automática (Reaper)

```javascript
// Worker executa a cada 30 segundos
reconcileExpiredReservations() {
    // Para cada reserva ativa:
    // 1. Verifica se now > expiresAt
    // 2. Marca como EXPIRED
    // 3. Devolve quantity ao availableStock
    // 4. Marca item no carrinho como expirado
    // 5. Emite evento RESERVATION_EXPIRED
}
```

### 5. Checkout (Completar Reserva)

```javascript
// Usuário finaliza compra
inventoryStore.checkout();

// Internamente:
// 1. Valida que não há itens expirados
// 2. Marca todas as reservas como COMPLETED
// 3. Estoque NÃO é devolvido (já estava decrementado)
// 4. Limpa o carrinho
// 5. Gera mensagem do WhatsApp
```

## ⚙️ Configuração

### Parâmetros Ajustáveis

```typescript
const config = {
    ttl: 5 * 60 * 1000,           // 5 minutos (300.000 ms)
    reaperInterval: 30 * 1000,    // 30 segundos (30.000 ms)
    warningThreshold: 60 * 1000,  // 1 minuto (60.000 ms)
};
```

### Estoque Inicial dos Produtos

```javascript
// Em inventory-integration.ts
const INVENTORY_CONFIG = {
    defaultStock: 10,              // Estoque padrão por produto
    loadFromJSON: true             // Carregar do products_sku_mapping.json
};
```

## 🎨 Estados Visuais

### Item do Carrinho Normal
- Timer azul mostrando tempo restante
- Botão "Renovar" para adicionar +5 minutos
- Opacity 100%, cores normais

### Item do Carrinho em Aviso (< 1 minuto)
- Timer laranja com animação de pulso
- Fundo do timer mudando para tom de alerta
- Botão "Renovar" destacado

### Item do Carrinho Crítico (< 30 segundos)
- Timer vermelho pulsante rápido
- Animação de urgência mais intensa

### Item do Carrinho Expirado
- Overlay "RESERVA EXPIRADA" rotacionado
- Opacity 50%, grayscale aplicado
- Timer mostra "EXPIRADO"
- Botão "Tentar Novamente" em vez de "Renovar"
- Mensagem de aviso explicativa

## 🔔 Sistema de Notificações (Toasts)

```javascript
// Tipos de toast:
showInventoryToast('Mensagem', 'success');  // ✅ Verde
showInventoryToast('Mensagem', 'error');    // ❌ Vermelho
showInventoryToast('Mensagem', 'warning');  // ⚠️ Laranja
showInventoryToast('Mensagem', 'info');     // ℹ️ Azul
```

### Eventos que Disparam Toasts:
- Item adicionado com sucesso
- Produto fora de estoque
- Reserva renovada
- Reserva expirada
- Erro ao adicionar/remover item

## 🔐 Prevenção de Overselling

### Guard Clauses na Reserva

```typescript
attemptReservation(productId, quantity) {
    // Guard 1: Produto existe?
    if (!product) {
        return { success: false, error: 'Produto não encontrado' };
    }
    
    // Guard 2: Estoque suficiente?
    if (product.availableStock < quantity) {
        return { success: false, error: 'Estoque insuficiente' };
    }
    
    // Operação atômica (em produção, usar transação de DB)
    product.availableStock -= quantity;
    // Criar reserva...
}
```

### Sincronização com LocalStorage

- Todas as mutações são persistidas imediatamente
- Estado é restaurado ao recarregar a página
- Reservas expiradas são reconciliadas no carregamento

## 📊 Indicadores de Estoque nos Produtos

```javascript
// Badges automáticos nos cards de produto:
// availableStock > 3:  "X disponível" (verde)
// availableStock <= 3: "Apenas X disponível" (laranja)
// availableStock = 0:  "ESGOTADO" (vermelho, botão desabilitado)
```

## 🎯 Eventos do Sistema (Observer Pattern)

```typescript
// Subscribe para eventos do inventário
inventoryStore.subscribe((event) => {
    switch (event.type) {
        case 'RESERVATION_CREATED':
            // Nova reserva criada
            break;
        case 'RESERVATION_EXPIRED':
            // Reserva expirou (devolvida ao estoque)
            break;
        case 'RESERVATION_COMPLETED':
            // Checkout realizado
            break;
        case 'STOCK_UPDATED':
            // Estoque alterado
            break;
    }
});
```

## 🚀 Como Usar

### 1. Incluir os Arquivos no HTML

```html
<!-- Estilos -->
<link rel="stylesheet" href="inventory-styles.css">

<!-- Scripts TypeScript compilados -->
<script type="module" src="/inventory-types.js"></script>
<script type="module" src="/inventory-store.js"></script>
<script type="module" src="/inventory-ui.js"></script>
<script type="module" src="/inventory-integration.js"></script>
```

### 2. O Sistema Inicializa Automaticamente

```javascript
// inventory-integration.ts inicializa no DOMContentLoaded
// Não precisa chamar nada manualmente!
```

### 3. Usar as Funções Globais (Já Integradas)

```javascript
// As funções existentes continuam funcionando:
addToCart(productId, name, image);      // Agora com reserva
removeFromCart(productId);               // Cancela reserva automaticamente
renderCartItems();                       // Renderiza com timers
getCart();                               // Retorna carrinho com reservas
```

## 🔧 Compilação

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Os arquivos TypeScript serão compilados para JavaScript
```

## 🐛 Debug

```javascript
// No console do navegador:
inventoryStore                    // Acessa o store global
inventoryStore.getProduct('b1')   // Verifica estoque de um produto
inventoryStore.getCart()          // Ver carrinho atual
cartTimerManager                  // Gerenciador de timers
```

## 📱 Responsividade

- Mobile: timers e controles compactos
- Tablet: layout intermediário
- Desktop: todos os elementos visíveis

## ♿ Acessibilidade

- Focus states definidos para navegação por teclado
- Screen reader friendly
- Respeita prefers-reduced-motion
- Alto contraste para textos importantes

## 🎨 Customização

### Alterar TTL (Tempo de Reserva)

```typescript
// Em inventory-store.ts, construtor:
this.config = {
    ttl: 10 * 60 * 1000,  // Alterar para 10 minutos
    // ...
};
```

### Alterar Cores dos Timers

```css
/* Em inventory-styles.css */
.reservation-timer {
    color: #seu-azul;  /* Cor normal */
}

.reservation-timer.timer-warning {
    color: #seu-laranja;  /* Cor de aviso */
}
```

### Alterar Estoque Padrão

```javascript
// Em inventory-integration.ts
const INVENTORY_CONFIG = {
    defaultStock: 20,  // Alterar valor padrão
    // ...
};
```

## 🔒 Segurança

### Client-Side
- Validações de estoque antes de adicionar
- Prevenção de race conditions via operações atômicas
- Session ID único por navegador

### Produção (Recomendações)
- Mover lógica crítica para backend
- Usar transações de banco de dados (ACID)
- Implementar Redis para gerenciamento de reservas distribuídas
- Adicionar autenticação para reservas
- Rate limiting para prevenção de abuse

## 📈 Performance

- Timers usam `requestAnimationFrame` (60 FPS)
- Reaper executa apenas a cada 30s (configurável)
- LocalStorage para persistência (não sobrecarrega servidor)
- Renderização otimizada com fragmentos de DOM

## 🧪 Testes

### Cenários de Teste

1. **Adicionar produto com estoque disponível**
   - ✅ Reserva criada, timer iniciado

2. **Adicionar produto sem estoque**
   - ❌ Toast de erro, produto não adicionado

3. **Deixar reserva expirar**
   - ⏰ Item marcado como expirado após 5 minutos
   - ✅ Estoque devolvido automaticamente

4. **Renovar reserva antes de expirar**
   - 🔄 Timer resetado para +5 minutos

5. **Checkout com reservas ativas**
   - ✅ Reservas marcadas como completadas
   - 📱 Mensagem enviada ao WhatsApp

6. **Checkout com item expirado**
   - ❌ Bloqueado, toast de aviso

## 📚 Referências Arquiteturais

- **Reserve-then-Commit Pattern**: Padrão de gestão de inventário em sistemas distribuídos
- **TTL (Time-To-Live)**: Expiração automática de recursos temporários
- **Observer Pattern**: Sistema de eventos para desacoplamento
- **Single Source of Truth**: Store centralizado como fonte única de dados
- **Optimistic UI**: Feedback visual imediato com reconciliação posterior

## 🤝 Manutenção

### Logs Importantes

```
🚀 Inicializando Sistema de Gestão de Estoque...
📦 Produtos carregados do JSON
✅ Reserva criada: [reservationId]
⏰ Reserva expirada: [reservationId]
🗑️ X reserva(s) expirada(s) e reconciliada(s)
```

### Monitoramento

- Verificar logs do Reaper para confirmar reconciliação
- Observar eventos de expiração no console
- Validar que estoque está sendo devolvido corretamente

## 📞 Suporte

Para dúvidas ou problemas:
1. Verificar logs do console (`inventoryStore` global disponível)
2. Conferir estado atual do carrinho e reservas
3. Validar que os arquivos foram carregados corretamente

---

**Desenvolvido seguindo as especificações do TTL Hold Pattern para E-commerce de Alta Concorrência**
