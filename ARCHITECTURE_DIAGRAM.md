# 📐 Arquitetura Visual do Sistema de Gestão de Estoque

## 🏗️ Diagrama de Componentes

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE                           │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Products │  │  Cart    │  │  Timer   │  │  Toast   │       │
│  │  Grid    │  │ Sidebar  │  │Component │  │ Notif.   │       │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘       │
└───────┼─────────────┼─────────────┼─────────────┼──────────────┘
        │             │             │             │
        │  onClick    │  render     │  tick       │  show
        │             │             │             │
┌───────▼─────────────▼─────────────▼─────────────▼──────────────┐
│                    INVENTORY UI LAYER                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  inventory-ui.ts                                         │   │
│  │  • CountdownTimer                                        │   │
│  │  • CartTimerManager                                      │   │
│  │  • renderCartWithTimers()                                │   │
│  │  • showToast()                                           │   │
│  └──────────────────────────┬───────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              │ uses
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                    INTEGRATION LAYER                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  inventory-integration.ts                                │   │
│  │  • overrideCartFunctions()                               │   │
│  │  • initializeInventorySystem()                           │   │
│  │  • handleReservation events                              │   │
│  │  • setupInventoryListeners()                             │   │
│  └──────────────────────────┬───────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              │ calls
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                    BUSINESS LOGIC LAYER                          │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  inventory-store.ts (SINGLE SOURCE OF TRUTH)             │   │
│  │                                                           │   │
│  │  InventoryStore (Singleton)                              │   │
│  │  ├── attemptReservation()  ← Guard Clauses               │   │
│  │  ├── renewReservation()                                  │   │
│  │  ├── completeReservation()                               │   │
│  │  ├── cancelReservation()                                 │   │
│  │  ├── addToCart()           ← Reserve-then-Commit         │   │
│  │  ├── removeFromCart()      ← Auto-cancel                 │   │
│  │  ├── checkout()            ← Validate & Complete         │   │
│  │  └── reconcileExpiredReservations() ← Reaper             │   │
│  │                                                           │   │
│  │  State:                                                   │   │
│  │  ├── products: Map<id, Product>                          │   │
│  │  ├── reservations: Map<id, Reservation>                  │   │
│  │  └── cart: CartItem[]                                    │   │
│  └──────────────────────────┬───────────────────────────────┘   │
└─────────────────────────────┼───────────────────────────────────┘
                              │
                              │ uses
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                         TYPE LAYER                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  inventory-types.ts                                      │   │
│  │  • Product interface                                     │   │
│  │  • Reservation interface                                 │   │
│  │  • CartItem interface                                    │   │
│  │  • ReservationStatus enum                                │   │
│  │  • Error classes                                         │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ persists to
                              │
┌─────────────────────────────▼───────────────────────────────────┐
│                    PERSISTENCE LAYER                             │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │  localStorage                                            │   │
│  │  ├── inventory_products                                  │   │
│  │  ├── inventory_reservations                              │   │
│  │  ├── inventory_session_id                                │   │
│  │  └── cart                                                │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Fluxo de Dados: Adicionar ao Carrinho

```
User clicks "Add to Cart"
         │
         ▼
┌────────────────────┐
│  UI Layer          │
│  Button Handler    │
└────────┬───────────┘
         │
         │ addToCart(id, name, image)
         ▼
┌────────────────────┐
│ Integration Layer  │
│ Override Function  │
└────────┬───────────┘
         │
         │ inventoryStore.addToCart()
         ▼
┌────────────────────────────────┐
│ Business Logic Layer           │
│ InventoryStore.addToCart()     │
│                                │
│ 1. Check availableStock        │ ← Guard Clause
│ 2. attemptReservation()        │ ← Create Reservation
│ 3. Decrement availableStock    │ ← State Mutation
│ 4. Create CartItem             │ ← Add to Cart
│ 5. saveState()                 │ ← Persist
│ 6. emit('RESERVATION_CREATED') │ ← Event
└────────┬───────────────────────┘
         │
         │ returns { success, reservation }
         ▼
┌────────────────────┐
│ Integration Layer  │
│ Event Handler      │
│                    │
│ • updateCartUI()   │
│ • updateCartCount()│
│ • showToast()      │
└────────┬───────────┘
         │
         ▼
┌────────────────────┐
│  UI Layer          │
│                    │
│ • Render timer     │
│ • Start countdown  │
│ • Show badge       │
└────────────────────┘
```

---

## ⏱️ Fluxo de Dados: Sistema de Timer

```
Reservation created with expiresAt
         │
         ▼
┌──────────────────────────────┐
│ UI Layer                     │
│ renderCartWithTimers()       │
│ • Create DOM element         │
│ • Find timer placeholder     │
└────────┬─────────────────────┘
         │
         │ createTimer(element, expiresAt)
         ▼
┌──────────────────────────────┐
│ CartTimerManager             │
│ • Store timer reference      │
│ • Manage lifecycle           │
└────────┬─────────────────────┘
         │
         │ new CountdownTimer()
         ▼
┌──────────────────────────────────────┐
│ CountdownTimer                       │
│                                      │
│ Loop (requestAnimationFrame):        │
│   1. Calculate time remaining        │
│   2. Format MM:SS                    │
│   3. Update DOM                      │
│   4. Check threshold states:         │
│      • > 1 min   → Blue              │
│      • < 1 min   → Orange + Pulse    │
│      • < 30 sec  → Red + Fast Pulse  │
│      • = 0       → EXPIRED           │
│   5. If expired, call onExpire()     │
│   6. Repeat (or stop if expired)     │
└────────┬─────────────────────────────┘
         │
         │ onExpire callback
         ▼
┌──────────────────────────────┐
│ Integration Layer            │
│ • Mark item as expired       │
│ • Render expired state       │
│ • Show notification          │
└──────────────────────────────┘
```

---

## 🗑️ Fluxo de Dados: Reaper (Garbage Collection)

```
Every 30 seconds (configurable)
         │
         ▼
┌───────────────────────────────────────┐
│ InventoryStore                        │
│ reconcileExpiredReservations()        │
│                                       │
│ FOR EACH active reservation:          │
│   ┌─────────────────────────────┐    │
│   │ now > expiresAt ?           │    │
│   └────┬───────────────┬────────┘    │
│        │ YES           │ NO           │
│        ▼               └→ Continue    │
│   ┌─────────────────────────────┐    │
│   │ 1. Mark as EXPIRED          │    │
│   │ 2. availableStock += qty    │    │
│   │ 3. Mark cart item expired   │    │
│   │ 4. emit('EXPIRED')          │    │
│   └─────────────────────────────┘    │
└───────────┬───────────────────────────┘
            │
            │ emit event
            ▼
┌───────────────────────────────────────┐
│ Integration Layer                     │
│ handleReservationExpired()            │
│                                       │
│ • Re-render cart item                 │
│ • Apply .cart-item-expired class      │
│ • Show "RESERVA EXPIRADA" overlay     │
│ • Show "Tentar Novamente" button      │
│ • Toast notification                  │
└───────────────────────────────────────┘
```

---

## 🔄 Fluxo de Dados: Renovar Reserva

```
User clicks "Renovar" button
         │
         ▼
┌────────────────────┐
│  UI Layer          │
│  Button Handler    │
└────────┬───────────┘
         │
         │ renewReservation(reservationId)
         ▼
┌────────────────────────────────────┐
│ Business Logic Layer               │
│ InventoryStore.renewReservation()  │
│                                    │
│ 1. Find reservation                │
│ 2. Check if ACTIVE                 │
│ 3. Update expiresAt = now + TTL    │
│ 4. saveState()                     │
│ 5. emit event                      │
└────────┬───────────────────────────┘
         │
         │ returns { success, reservation }
         ▼
┌────────────────────┐
│ UI Layer           │
│                    │
│ • Update timer     │
│ • Reset countdown  │
│ • Remove warnings  │
│ • Show toast       │
└────────────────────┘
```

---

## 📱 Fluxo de Dados: Checkout

```
User clicks "Finalizar pelo WhatsApp"
         │
         ▼
┌────────────────────────────────┐
│ Integration Layer              │
│ handleCheckout()               │
│                                │
│ 1. Get cart                    │
│ 2. Check for expired items     │ ← Guard Clause
│    └─ If expired: Block        │
│ 3. inventoryStore.checkout()   │
└────────┬───────────────────────┘
         │
         ▼
┌─────────────────────────────────────┐
│ Business Logic Layer                │
│ InventoryStore.checkout()           │
│                                     │
│ FOR EACH cart item:                 │
│   ┌────────────────────────────┐   │
│   │ 1. Find reservation        │   │
│   │ 2. Mark as COMPLETED       │   │
│   │ 3. Keep stock decremented  │   │
│   └────────────────────────────┘   │
│                                     │
│ 4. Clear cart                       │
│ 5. saveState()                      │
│ 6. emit('COMPLETED')                │
└────────┬────────────────────────────┘
         │
         │ returns true
         ▼
┌─────────────────────────────────────┐
│ Integration Layer                   │
│ generateWhatsAppMessage()           │
│                                     │
│ 1. Format message with SKUs         │
│ 2. Encode for URL                   │
│ 3. Open WhatsApp Web/App            │
│ 4. Close cart sidebar               │
│ 5. Show success toast               │
└─────────────────────────────────────┘
```

---

## 🎭 Diagrama de Estados do Timer

```
┌──────────┐
│  CREATED │
└────┬─────┘
     │ start()
     ▼
┌──────────────────┐
│  NORMAL          │  timeRemaining > 60s
│  🟦 Blue         │  No animation
│  Calm state      │
└────┬─────────────┘
     │ time passes
     │ < 60s remaining
     ▼
┌──────────────────┐
│  WARNING         │  60s > timeRemaining > 30s
│  🟧 Orange       │  Pulse animation (slow)
│  .timer-warning  │  .timer-pulse
└────┬─────────────┘
     │ time passes
     │ < 30s remaining
     ▼
┌──────────────────┐
│  CRITICAL        │  timeRemaining < 30s
│  🟥 Red          │  Fast pulse animation
│  .timer-critical │  High urgency
└────┬─────────────┘
     │ time passes
     │ = 0s
     ▼
┌──────────────────┐
│  EXPIRED         │  timeRemaining = 0
│  ⚫ Grayscale    │  Timer stopped
│  .timer-expired  │  Overlay shown
│  "EXPIRADO"      │  "Tentar Novamente"
└──────────────────┘
     
     ↓ User action
     
┌──────────────────┐
│  RETRY/RENEW     │
└────┬─────────────┘
     │
     ├─ Renew → Back to NORMAL state (reset timer)
     │
     └─ Retry → New reservation created
```

---

## 🧩 Diagrama de Classes Simplificado

```typescript
┌─────────────────────────────────┐
│  InventoryStore (Singleton)     │
├─────────────────────────────────┤
│ - state: InventoryState         │
│ - config: InventoryConfig       │
│ - reaperIntervalId: number      │
│ - listeners: Set<Function>      │
├─────────────────────────────────┤
│ + attemptReservation()          │
│ + renewReservation()            │
│ + completeReservation()         │
│ + cancelReservation()           │
│ + addToCart()                   │
│ + removeFromCart()              │
│ + checkout()                    │
│ + subscribe()                   │
│ - reconcileExpiredReservations()│
│ - startReaper()                 │
│ - saveState()                   │
│ - loadState()                   │
└─────────────────────────────────┘
         uses ↓
┌─────────────────────────────────┐
│  Product                        │
├─────────────────────────────────┤
│ + id: string                    │
│ + name: string                  │
│ + totalStock: number            │
│ + availableStock: number        │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  Reservation                    │
├─────────────────────────────────┤
│ + reservationId: string (UUID)  │
│ + productId: string             │
│ + sessionId: string             │
│ + quantity: number              │
│ + createdAt: string             │
│ + expiresAt: string             │
│ + status: ReservationStatus     │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  CountdownTimer                 │
├─────────────────────────────────┤
│ - element: HTMLElement          │
│ - expiresAt: Date               │
│ - animationFrameId: number      │
│ - onExpire: Function            │
├─────────────────────────────────┤
│ + start()                       │
│ + updateExpiresAt()             │
│ + destroy()                     │
│ - render()                      │
│ - handleExpiration()            │
└─────────────────────────────────┘

┌─────────────────────────────────┐
│  CartTimerManager               │
├─────────────────────────────────┤
│ - timers: Map<string, Timer>    │
├─────────────────────────────────┤
│ + createOrUpdateTimer()         │
│ + renewTimer()                  │
│ + destroyTimer()                │
│ + destroyAll()                  │
└─────────────────────────────────┘
```

---

## 🔐 Diagrama de Segurança e Validações

```
┌────────────────────────────────────────────────────┐
│              SECURITY LAYERS                       │
├────────────────────────────────────────────────────┤
│                                                    │
│  Layer 1: UI Validation                           │
│  ├─ Disable button if out of stock               │
│  ├─ Visual feedback (badges)                     │
│  └─ Toast notifications                          │
│                                                    │
│  Layer 2: Business Logic Validation              │
│  ├─ Guard Clause: Product exists?                │
│  ├─ Guard Clause: Stock available?               │
│  ├─ Guard Clause: Reservation active?            │
│  └─ Atomic operations via Store                  │
│                                                    │
│  Layer 3: State Management                       │
│  ├─ Single Source of Truth (Store)              │
│  ├─ Immutable reservation records                │
│  ├─ Session ID per browser                       │
│  └─ Persistence in localStorage                  │
│                                                    │
│  Layer 4: Automatic Reconciliation               │
│  ├─ Reaper worker (every 30s)                    │
│  ├─ Expire old reservations                      │
│  ├─ Return stock to pool                         │
│  └─ Clean up stale data                          │
│                                                    │
│  Production Recommendations:                      │
│  ├─ Move to backend (Node.js/Express)           │
│  ├─ Database transactions (PostgreSQL/MySQL)     │
│  ├─ Redis for distributed locks                  │
│  ├─ Rate limiting (prevent abuse)                │
│  └─ Authentication & Authorization               │
│                                                    │
└────────────────────────────────────────────────────┘
```

---

## 📊 Diagrama de Performance

```
Performance Optimizations Applied:
═══════════════════════════════════

┌─ Timer Rendering ─────────────────────┐
│ Using: requestAnimationFrame          │
│ Why: 60 FPS smooth animation          │
│ Instead of: setInterval (can lag)     │
└───────────────────────────────────────┘

┌─ Reaper Execution ────────────────────┐
│ Interval: 30 seconds (configurable)   │
│ Why: Balance between responsiveness   │
│      and CPU usage                    │
│ Only processes ACTIVE reservations    │
└───────────────────────────────────────┘

┌─ DOM Manipulation ────────────────────┐
│ Using: DocumentFragment               │
│ Why: Single reflow/repaint            │
│ Instead of: Multiple appendChild      │
└───────────────────────────────────────┘

┌─ Event Listeners ─────────────────────┐
│ Using: Event delegation               │
│ Why: Less memory, better performance  │
│ Attached to: Container elements       │
└───────────────────────────────────────┘

┌─ State Persistence ───────────────────┐
│ Using: localStorage (sync)            │
│ Why: Instant read/write               │
│ Future: IndexedDB for large datasets  │
└───────────────────────────────────────┘
```

---

## 🌐 Diagrama de Escalabilidade

```
Current Architecture (Client-Side):
═══════════════════════════════════

Browser A                Browser B                Browser C
   │                        │                        │
   ├─ localStorage          ├─ localStorage          ├─ localStorage
   ├─ inventoryStore        ├─ inventoryStore        ├─ inventoryStore
   └─ sessionId: xxx        └─ sessionId: yyy        └─ sessionId: zzz

   ⚠️  Problem: No synchronization between browsers


Recommended Production Architecture:
═══════════════════════════════════

┌───────────────────────────────────────────────────┐
│                   Load Balancer                    │
└─────────────────┬─────────────────────────────────┘
                  │
        ┌─────────┴─────────┐
        ▼                   ▼
┌──────────────┐    ┌──────────────┐
│  Backend 1   │    │  Backend 2   │
│  Node.js     │    │  Node.js     │
└──────┬───────┘    └──────┬───────┘
       │                   │
       └─────────┬─────────┘
                 ▼
       ┌──────────────────┐
       │  Redis Cluster   │  ← Distributed reservations
       │  • TTL keys      │  ← Auto-expiration
       │  • Atomic ops    │  ← DECR/INCR
       └────────┬─────────┘
                │
                ▼
       ┌──────────────────┐
       │  PostgreSQL      │  ← Persistent storage
       │  • Products      │  ← Stock info
       │  • Orders        │  ← Completed reservations
       └──────────────────┘
```

Esta arquitetura visual te dá uma compreensão completa de como todos os componentes se conectam e interagem! 🎯

---

**Próximos arquivos a consultar:**
- [INVENTORY_SYSTEM_DOCS.md](./INVENTORY_SYSTEM_DOCS.md) - Documentação técnica
- [INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md) - Guia de instalação
- [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) - Como integrar no HTML
