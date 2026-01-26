// ========================================
// INTEGRAÇÃO: Sistema de Reserva + Carrinho Existente
// ========================================

/**
 * Este módulo adiciona funcionalidade de reserva temporária
 * ao sistema de carrinho existente, mantendo compatibilidade total.
 */

// Configurações
const RESERVATION_DURATION = 5 * 60 * 1000; // 5 minutos em ms
const REAPER_INTERVAL = 1000; // Verifica a cada 1 segundo

// Estado em memória das reservas
let reservations = {};
let reaperInterval = null;
let activeTimerFrames = {}; // Rastreia IDs dos requestAnimationFrame ativos

// ========================================
// FUNÇÕES DE RESERVA
// ========================================

/**
 * Cria uma reserva quando produto é adicionado ao carrinho
 */
function createReservation(productId) {
    const now = Date.now();
    const expiresAt = now + RESERVATION_DURATION;
    
    reservations[productId] = {
        id: productId,
        createdAt: now,
        expiresAt: expiresAt,
        status: 'active'
    };
    
    console.log(`🔒 Reserva criada para ${productId}, expira em 5 minutos`);
    return reservations[productId];
}

/**
 * Renova uma reserva existente por mais 5 minutos
 */
function renewReservation(productId) {
    if (!reservations[productId]) {
        console.warn(`⚠️ Tentando renovar reserva inexistente: ${productId}`);
        return null;
    }
    
    const now = Date.now();
    reservations[productId].expiresAt = now + RESERVATION_DURATION;
    reservations[productId].status = 'active';
    
    console.log(`♻️ Reserva renovada para ${productId}`);
    return reservations[productId];
}

/**
 * Remove uma reserva
 */
function removeReservation(productId) {
    if (reservations[productId]) {
        delete reservations[productId];
        console.log(`🗑️ Reserva removida para ${productId}`);
    }
    
    // Cancelar timer se estiver ativo
    if (activeTimerFrames[productId]) {
        cancelAnimationFrame(activeTimerFrames[productId]);
        delete activeTimerFrames[productId];
        console.log(`⏹️ Timer cancelado: ${productId}`);
    }
}

/**
 * Verifica se a reserva está expirada
 */
function isReservationExpired(productId) {
    const reservation = reservations[productId];
    if (!reservation) {
        console.log(`⚠️ Sem reserva para ${productId}, considerando como não expirado`);
        return false;
    }
    
    const isExpired = Date.now() >= reservation.expiresAt;
    if (isExpired) {
        console.log(`⏰ Reserva ${productId} EXPIRADA (${new Date(reservation.expiresAt).toLocaleTimeString()})`);
    }
    
    return isExpired;
}

/**
 * Retorna tempo restante em milissegundos
 */
function getTimeRemaining(productId) {
    const reservation = reservations[productId];
    if (!reservation) return 0;
    
    const remaining = reservation.expiresAt - Date.now();
    return Math.max(0, remaining);
}

// ========================================
// REAPER (LIMPADOR DE RESERVAS EXPIRADAS)
// ========================================

/**
 * Verifica e remove produtos com reservas expiradas do carrinho
 */
function checkExpiredReservations() {
    const cart = getCart();
    let hasExpired = false;
    
    cart.forEach(item => {
        if (isReservationExpired(item.id)) {
            console.log(`⏰ Reserva expirada para ${item.name}`);
            hasExpired = true;
        }
    });
    
    if (hasExpired) {
        renderCartItems(); // Re-renderiza para mostrar itens expirados
    }
}

/**
 * Inicia o verificador automático de reservas expiradas
 */
function startReaper() {
    if (reaperInterval) return; // Já está rodando
    
    console.log('🔄 Iniciando Reaper (verificador de reservas)');
    reaperInterval = setInterval(checkExpiredReservations, REAPER_INTERVAL);
}

/**
 * Para o verificador
 */
function stopReaper() {
    if (reaperInterval) {
        clearInterval(reaperInterval);
        reaperInterval = null;
        console.log('⏸️ Reaper pausado');
    }
}

// ========================================
// COMPONENTE: CONTADOR DE TEMPO
// ========================================

/**
 * Cria e retorna um elemento de contador de tempo para um produto
 */
function createTimerElement(productId) {
    const timerContainer = document.createElement('div');
    timerContainer.className = 'reservation-timer-container';
    timerContainer.setAttribute('data-product-id', productId);
    
    // Garantir que existe uma reserva para este produto
    if (!reservations[productId]) {
        console.log(`⚠️ Criando reserva ausente para ${productId} no createTimerElement`);
        createReservation(productId);
    }
    
    // Verificar se está expirado
    if (isReservationExpired(productId)) {
        console.log(`⏰ Produto ${productId} está expirado`);
        timerContainer.innerHTML = `
            <div class="reservation-timer expired">
                <span class="timer-icon">⏰</span>
                <span class="timer-text">Tempo esgotado!</span>
            </div>
        `;
        return timerContainer;
    }
    
    console.log(`✅ Timer ativo criado para ${productId}`);
    
    // Timer ativo
    const timerElement = document.createElement('div');
    timerElement.className = 'reservation-timer active';
    timerElement.innerHTML = `
        <span class="timer-icon">⏱️</span>
        <span class="timer-label">Reservado por:</span>
        <span class="timer-countdown">05:00</span>
        <button class="timer-renew" data-id="${productId}" title="Renovar reserva">
            <i data-lucide="refresh-cw"></i>
        </button>
    `;
    
    timerContainer.appendChild(timerElement);
    
    // Iniciar atualização do contador
    updateTimerDisplay(timerContainer, productId);
    
    return timerContainer;
}

/**
 * Atualiza o display do timer em tempo real
 */
function updateTimerDisplay(timerContainer, productId) {
    const countdownSpan = timerContainer.querySelector('.timer-countdown');
    if (!countdownSpan) return;
    
    const update = () => {
        const remaining = getTimeRemaining(productId);
        
        if (remaining <= 0) {
            // Timer expirou
            const timerElement = timerContainer.querySelector('.reservation-timer');
            if (timerElement) {
                timerElement.className = 'reservation-timer expired';
                timerElement.innerHTML = `
                    <span class="timer-icon">⏰</span>
                    <span class="timer-text">Tempo esgotado!</span>
                `;
            }
            return; // Para a atualização
        }
        
        // Calcular minutos e segundos
        const minutes = Math.floor(remaining / 60000);
        const seconds = Math.floor((remaining % 60000) / 1000);
        
        // Formatar MM:SS
        const formattedTime = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        countdownSpan.textContent = formattedTime;
        
        // Aplicar estado visual (warning/critical)
        const timerElement = timerContainer.querySelector('.reservation-timer');
        if (timerElement) {
            timerElement.classList.remove('warning', 'critical');
            
            if (remaining < 30000) { // < 30 segundos
                timerElement.classList.add('critical');
            } else if (remaining < 60000) { // < 1 minuto
                timerElement.classList.add('warning');
            }
        }
        
        // Continuar atualizando e armazenar o frame ID
        activeTimerFrames[productId] = requestAnimationFrame(update);
    };
    
    // Cancelar timer anterior se existir
    if (activeTimerFrames[productId]) {
        cancelAnimationFrame(activeTimerFrames[productId]);
    }
    
    // Iniciar loop de atualização e armazenar o frame ID
    activeTimerFrames[productId] = requestAnimationFrame(update);
}

// ========================================
// OVERRIDE: RENDERIZAÇÃO DO CARRINHO
// ========================================

/**
 * Sobrescreve a renderização original para adicionar timers
 */
const originalRenderCartItems = window.renderCartItems || renderCartItems;

window.renderCartItems = function renderCartItemsWithTimers() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;
    
    // Cancelar todos os timers ativos antes de re-renderizar
    Object.keys(activeTimerFrames).forEach(productId => {
        if (activeTimerFrames[productId]) {
            cancelAnimationFrame(activeTimerFrames[productId]);
        }
    });
    activeTimerFrames = {}; // Limpar registro
    console.log('🧹 Todos os timers cancelados antes de re-renderizar');
    
    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        const empty = document.createElement("div");
        empty.id = "empty-cart-message";
        empty.className = "empty-cart-message";
        empty.innerHTML = `
            <div class="empty-cart-icon">🏖️</div>
            <div>Seu carrinho está vazio</div>
            <div style="font-size: 0.875rem; margin-top: 0.5rem; opacity: 0.7;">Adicione alguns produtos para começar!</div>
        `;
        container.appendChild(empty);
        if (typeof lucide !== "undefined") lucide.createIcons();
        return;
    }

    cart.forEach(item => {
        const div = document.createElement("div");
        const isExpired = isReservationExpired(item.id);
        
        div.className = `beach-cart-item ${isExpired ? 'cart-item-expired' : ''}`;
        div.innerHTML = `
            <div class="product-image-container">
                <div class="product-image">
                    ${item.imageSrc ? `<img src="${item.imageSrc}" alt="${item.name}">` : "👙"}
                </div>
                <div class="quantity-badge">${Number(item.quantity) || 0}</div>
            </div>
            <div class="product-details">
                <div class="product-name">${item.name}</div>
            </div>
            <div class="product-controls">
                <button class="remove-btn" data-id="${item.id}">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        
        // Adicionar timer ABAIXO do item
        const timerElement = createTimerElement(item.id);
        div.appendChild(timerElement);
        
        container.appendChild(div);
    });

    // Re-inicializar ícones Lucide
    if (typeof lucide !== "undefined") {
        lucide.createIcons();
    }
    
    // Configurar listeners dos botões de remoção
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const id = e.currentTarget.dataset.id;
            removeFromCart(id);
        });
    });
    
    // Configurar listeners de renovação
    setupRenewListeners();
    
    // Atualizar aviso de reservas no rodapé
    updateReservationWarning();
};

// ========================================
// LISTENERS E INTERAÇÕES
// ========================================

/**
 * Configura listeners para os botões de renovação
 */
function setupRenewListeners() {
    const renewButtons = document.querySelectorAll('.timer-renew');
    renewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.getAttribute('data-id');
            
            if (renewReservation(productId)) {
                console.log(`✅ Reserva renovada com sucesso: ${productId}`);
                renderCartItems(); // Re-renderiza para atualizar UI
                
                // Feedback visual
                btn.classList.add('renew-success');
                setTimeout(() => btn.classList.remove('renew-success'), 1000);
            }
        });
    });
}

/**
 * Atualiza aviso de reservas temporárias no rodapé do carrinho
 */
function updateReservationWarning() {
    const footer = document.querySelector('.cart-footer');
    if (!footer) return;
    
    let warningDiv = footer.querySelector('.reservation-warning');
    
    if (!warningDiv) {
        warningDiv = document.createElement('div');
        warningDiv.className = 'reservation-warning';
        footer.insertBefore(warningDiv, footer.firstChild);
    }
    
    warningDiv.innerHTML = `
        <div style="text-align: center; padding: 0.75rem; background: rgba(249, 115, 22, 0.1); border-radius: 0.5rem; margin-bottom: 1rem; color: #1f2937; font-size: 0.75rem;">
            ⚠️ Itens no carrinho são reservados temporariamente por 5 minutos
        </div>
    `;
}

// ========================================
// OVERRIDE: ADICIONAR AO CARRINHO
// ========================================

/**
 * Sobrescreve addToCart para criar reserva automaticamente
 */
const originalAddToCart = window.addToCart || addToCart;

window.addToCart = function addToCartWithReservation(productId, productName, productImageSrc) {
    console.log(`📦 addToCart chamado para: ${productId}`);
    
    // Criar reserva ANTES de adicionar ao carrinho
    createReservation(productId);
    console.log(`✅ Reserva criada ANTES do addToCart`);
    
    // Chamar função original
    originalAddToCart(productId, productName, productImageSrc);
    
    // Re-renderizar para mostrar timer
    if (typeof renderCartItems === 'function') {
        renderCartItems();
    }
};

// ========================================
// OVERRIDE: REMOVER DO CARRINHO
// ========================================

/**
 * Sobrescreve removeFromCart para limpar reserva APENAS quando item é totalmente removido
 */
const originalRemoveFromCart = window.removeFromCart || removeFromCart;

window.removeFromCart = function removeFromCartWithReservation(productId) {
    console.log(`🗑️ removeFromCart chamado para: ${productId}`);
    
    // Obter carrinho atual
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    
    if (!item) return; // Item não encontrado
    
    const quantity = Number(item.quantity) || 0;
    
    // --- LÓGICA DE RESERVA ---
    if (quantity <= 1) {
        console.log(`   ❌ Item será removido completamente - cancelando reserva`);
        removeReservation(productId);
    } else {
        console.log(`   ➖ Item será decrementado - mantendo reserva`);
    }
    
    // --- LÓGICA DE REMOÇÃO (Substitui original para garantir renderização correta) ---
    // Precisamos reimplementar para garantir que renderCartItems() chame NOSSA versão
    // e não a versão original interna do script.js
    
    if (quantity > 1) {
        item.quantity = quantity - 1;
    } else {
        cart = cart.filter(i => i.id !== productId);
    }

    // Salvar e atualizar UI
    saveCart(cart);
    updateCartCount();
    
    // Chamar explicitamente nossa versão da renderização
    if (typeof renderCartItemsWithTimers === 'function') {
        renderCartItemsWithTimers();
    } else {
        // Fallback
        window.renderCartItems();
    }
};

// ========================================
// INICIALIZAÇÃO
// ========================================

/**
 * Inicializa o sistema de reservas
 */
function initializeReservationSystem() {
    console.log('🚀 Inicializando Sistema de Reservas com Timers');
    
    // Criar reservas para itens já no carrinho (ao recarregar página)
    const cart = getCart();
    if (cart && cart.length > 0) {
        console.log(`📋 Criando reservas para ${cart.length} itens existentes no carrinho`);
        cart.forEach(item => {
            if (!reservations[item.id]) {
                console.log(`🔒 Criando reserva inicial para ${item.id}`);
                createReservation(item.id);
            }
        });
    }
    
    // Iniciar o Reaper
    startReaper();
    
    // Re-renderizar carrinho com timers se estiver aberto
    const cartSidebar = document.getElementById('cart-sidebar');
    if (cartSidebar && cartSidebar.classList.contains('is-open')) {
        console.log('🔄 Re-renderizando carrinho aberto com timers');
        if (typeof renderCartItems === 'function') {
            renderCartItems();
        }
    }
    
    console.log('✅ Sistema de Reservas inicializado com sucesso');
    console.log('📊 Reservas ativas:', Object.keys(reservations).length);
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeReservationSystem);
} else {
    initializeReservationSystem();
}

// Exportar funções globais para debug
window.__reservationSystem = {
    reservations,
    createReservation,
    renewReservation,
    removeReservation,
    isReservationExpired,
    getTimeRemaining,
    startReaper,
    stopReaper
};
