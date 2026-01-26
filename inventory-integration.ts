/**
 * Integração do Sistema de Estoque com o Carrinho Existente
 * Conecta inventory-store.ts com o script.js legado
 */

// @ts-ignore - Imports TypeScript
import { inventoryStore } from './inventory-store.js';
import { 
    cartTimerManager, 
    renderCartWithTimers,
    showToast 
} from './inventory-ui.js';

/**
 * Configuração e Inicialização
 */
const INVENTORY_CONFIG = {
    // Configurar estoque inicial dos produtos
    defaultStock: 10, // Estoque padrão por produto
    
    // Produtos podem ser carregados do JSON existente
    loadFromJSON: true
};

/**
 * Inicializar sistema de estoque
 */
async function initializeInventorySystem() {
    console.log('🚀 Inicializando Sistema de Gestão de Estoque...');

    try {
        // Carregar produtos do JSON existente
        if (INVENTORY_CONFIG.loadFromJSON) {
            await loadProductsFromJSON();
        }

        // Configurar listeners de eventos do inventoryStore
        setupInventoryListeners();

        // Sobrescrever funções globais do carrinho
        overrideCartFunctions();

        // Inicializar UI
        initializeCartUI();

        console.log('✅ Sistema de Estoque inicializado com sucesso!');
    } catch (error) {
        console.error('❌ Erro ao inicializar sistema de estoque:', error);
    }
}

/**
 * Carregar produtos do JSON e inicializar estoque
 */
async function loadProductsFromJSON() {
    try {
        const response = await fetch('./products_sku_mapping.json');
        const data = await response.json();

        // Processar cada categoria
        Object.keys(data).forEach(category => {
            const products = data[category];
            if (Array.isArray(products)) {
                products.forEach(product => {
                    // Inicializar produto no inventário
                    const productId = product.old_id || product.sku;
                    const name = product.name || `Produto ${productId}`;
                    const stock = product.stock || INVENTORY_CONFIG.defaultStock;
                    
                    inventoryStore.initializeProduct(
                        productId,
                        name,
                        stock
                    );
                });
            }
        });

        console.log('📦 Produtos carregados do JSON e inicializados no inventário');
    } catch (error) {
        console.warn('⚠️ Não foi possível carregar products_sku_mapping.json, usando valores padrão');
        
        // Fallback: inicializar alguns produtos padrão
        initializeDefaultProducts();
    }
}

/**
 * Inicializar produtos padrão (fallback)
 */
function initializeDefaultProducts() {
    // Biquínis
    for (let i = 1; i <= 46; i++) {
        inventoryStore.initializeProduct(
            `b${i}`,
            `Biquíni ${i}`,
            INVENTORY_CONFIG.defaultStock
        );
    }

    // Maiôs
    for (let i = 1; i <= 29; i++) {
        inventoryStore.initializeProduct(
            `m${i}`,
            `Maiô ${i}`,
            INVENTORY_CONFIG.defaultStock
        );
    }

    // Saídas de Banho
    for (let i = 1; i <= 9; i++) {
        inventoryStore.initializeProduct(
            `s${i}`,
            `Saída de Banho ${i}`,
            INVENTORY_CONFIG.defaultStock
        );
    }

    // Infantil
    for (let i = 1; i <= 33; i++) {
        inventoryStore.initializeProduct(
            `inf${i}`,
            `Infantil ${i}`,
            INVENTORY_CONFIG.defaultStock
        );
    }

    console.log('📦 Produtos padrão inicializados');
}

/**
 * Configurar listeners de eventos do inventário
 */
function setupInventoryListeners() {
    inventoryStore.subscribe((event) => {
        console.log('📢 Evento do inventário:', event.type, event.payload);

        switch (event.type) {
            case 'RESERVATION_CREATED':
                handleReservationCreated(event.payload);
                break;
            
            case 'RESERVATION_EXPIRED':
                handleReservationExpired(event.payload);
                break;
            
            case 'RESERVATION_COMPLETED':
                handleReservationCompleted(event.payload);
                break;
            
            case 'STOCK_UPDATED':
                handleStockUpdated(event.payload);
                break;
        }
    });
}

/**
 * Handlers de eventos
 */
function handleReservationCreated(payload: any) {
    console.log('✅ Reserva criada:', payload.reservation.reservationId);
    
    // Atualizar UI se o carrinho estiver aberto
    if (isCartOpen()) {
        updateCartUI();
    }
    
    // Atualizar contador do carrinho
    updateCartCount();
}

function handleReservationExpired(payload: any) {
    console.log('⏰ Reserva expirada:', payload.reservationId);
    
    // Atualizar UI para mostrar item expirado
    if (isCartOpen()) {
        updateCartUI();
    }
    
    // Mostrar notificação
    showInventoryToast('⚠️ Uma reserva expirou. Clique em "Tentar Novamente" para reservar novamente.', 'warning');
}

function handleReservationCompleted(payload: any) {
    console.log('✅ Reserva completada:', payload.reservationId);
}

function handleStockUpdated(payload: any) {
    console.log('📦 Estoque atualizado:', payload.productId);
    
    // Atualizar badges de estoque nos produtos, se existirem
    updateProductStockBadges(payload.productId);
}

/**
 * Sobrescrever funções globais do carrinho para usar o inventoryStore
 */
function overrideCartFunctions() {
    // Salvar referências originais
    const originalAddToCart = window.addToCart;
    const originalRemoveFromCart = window.removeFromCart;
    const originalRenderCartItems = window.renderCartItems;

    // Nova função addToCart com gestão de estoque
    window.addToCart = function(productId: string, productName?: string, productImageSrc?: string) {
        if (!productId) {
            console.warn('⚠️ Tentativa de adicionar produto sem ID');
            return;
        }

        console.log('🛒 Adicionando ao carrinho com gestão de estoque:', productId);

        // Verificar estoque disponível
        const availableStock = inventoryStore.getAvailableStock(productId);
        
        if (availableStock <= 0) {
            showInventoryToast(`❌ Produto "${productName || productId}" está fora de estoque!`, 'error');
            return;
        }

        // Tentar adicionar ao carrinho (cria reserva automaticamente)
        const result = inventoryStore.addToCart(
            productId,
            productName || `Produto ${productId}`,
            productImageSrc
        );

        if (result.success) {
            console.log('✅ Produto adicionado com reserva:', result.reservation);
            showInventoryToast(`✅ Produto adicionado! Reservado por 5 minutos.`, 'success');
            
            // Atualizar UI
            updateCartCount();
            if (isCartOpen()) {
                updateCartUI();
            }
        } else {
            console.error('❌ Falha ao adicionar produto:', result.error);
            showInventoryToast(`❌ ${result.error || 'Não foi possível adicionar o produto'}`, 'error');
        }
    };

    // Nova função removeFromCart com gestão de estoque
    window.removeFromCart = function(productId: string) {
        if (!productId) return;

        console.log('🗑️ Removendo do carrinho:', productId);

        // Remover usando inventoryStore (cancela reservas automaticamente)
        inventoryStore.removeFromCart(productId);

        // Atualizar UI
        updateCartCount();
        updateCartUI();
    };

    // Nova função renderCartItems com timers
    window.renderCartItems = function() {
        const container = document.getElementById('cart-items-container');
        if (!container) {
            console.warn('⚠️ Container do carrinho não encontrado');
            return;
        }

        const cart = inventoryStore.getCart();
        
        // Renderizar com timers
        renderCartWithTimers(container, cart, cartTimerManager);
        
        console.log('🎨 Carrinho renderizado com timers:', cart.length, 'itens');
    };

    // Sobrescrever getCart para usar inventoryStore
    window.getCart = function() {
        return inventoryStore.getCart();
    };

    console.log('🔧 Funções globais do carrinho sobrescritas com gestão de estoque');
}

/**
 * Inicializar UI do carrinho
 */
function initializeCartUI() {
    // Configurar botão de checkout com gestão de estoque
    const checkoutBtn = document.getElementById('whatsapp-checkout-btn');
    if (checkoutBtn) {
        // Remover listeners antigos
        const newCheckoutBtn = checkoutBtn.cloneNode(true) as HTMLElement;
        checkoutBtn.parentNode?.replaceChild(newCheckoutBtn, checkoutBtn);
        
        // Adicionar novo listener
        newCheckoutBtn.addEventListener('click', handleCheckout);
        console.log('✅ Botão de checkout configurado');
    }

    // Renderizar carrinho inicial
    if (isCartOpen()) {
        updateCartUI();
    }

    // Atualizar contador inicial
    updateCartCount();
}

/**
 * Handler de checkout com gestão de estoque
 */
function handleCheckout(e: Event) {
    e.preventDefault();
    
    const cart = inventoryStore.getCart();
    
    if (cart.length === 0) {
        showInventoryToast('❌ Seu carrinho está vazio!', 'error');
        return;
    }

    // Verificar se há itens expirados
    const expiredItems = cart.filter(item => item.isExpired);
    if (expiredItems.length > 0) {
        showInventoryToast(
            `⚠️ Existem ${expiredItems.length} item(ns) com reserva expirada. Remova-os ou tente reservar novamente.`,
            'warning'
        );
        return;
    }

    // Completar todas as reservas
    const checkoutSuccess = inventoryStore.checkout();
    
    if (checkoutSuccess) {
        // Gerar mensagem do WhatsApp
        generateWhatsAppMessage(cart);
    } else {
        showInventoryToast('❌ Erro ao finalizar compra. Tente novamente.', 'error');
    }
}

/**
 * Gerar mensagem do WhatsApp com informações de estoque
 */
function generateWhatsAppMessage(cart: any[]) {
    const WHATSAPP_NUMBER = '5581996992616';
    
    let message = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
    
    cart.forEach(item => {
        const quantity = item.quantity || 1;
        const sku = getSkuFromId(item.id);
        message += `- ${item.name} [Código: ${sku}] (${quantity}x)\n`;
    });

    const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    message += `\n📦 Total de itens: ${totalItems}`;
    message += `\n🏷️ Produtos: ${cart.length}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    console.log('📱 Abrindo WhatsApp com mensagem:', message);
    window.open(whatsappUrl, '_blank');
    
    // Fechar carrinho
    closeCart();
    
    showInventoryToast('✅ Pedido enviado para o WhatsApp!', 'success');
}

/**
 * Utilitários
 */
function isCartOpen(): boolean {
    const overlay = document.getElementById('cart-overlay');
    const sidebar = document.getElementById('cart-sidebar');
    return !!(overlay?.classList.contains('is-visible') && sidebar?.classList.contains('is-open'));
}

function closeCart(): void {
    const overlay = document.getElementById('cart-overlay');
    const sidebar = document.getElementById('cart-sidebar');
    overlay?.classList.remove('is-visible');
    sidebar?.classList.remove('is-open');
}

function updateCartUI(): void {
    if (typeof window.renderCartItems === 'function') {
        window.renderCartItems();
    }
}

function updateCartCount(): void {
    const cart = inventoryStore.getCart();
    const countSpan = document.getElementById('cart-count');
    
    if (countSpan) {
        const total = cart.reduce((acc, item) => acc + (item.quantity || 0), 0);
        countSpan.textContent = total > 0 ? String(total) : '';
        countSpan.classList.toggle('visible', total > 0);
    }
}

function updateProductStockBadges(productId: string): void {
    const availableStock = inventoryStore.getAvailableStock(productId);
    
    // Atualizar badges de estoque nos cards de produto
    const productCards = document.querySelectorAll(`[data-id="${productId}"]`);
    
    productCards.forEach(card => {
        let badge = card.querySelector('.stock-badge');
        
        if (!badge) {
            badge = document.createElement('div');
            badge.className = 'stock-badge';
            card.appendChild(badge);
        }
        
        if (availableStock <= 0) {
            badge.textContent = 'ESGOTADO';
            badge.classList.add('stock-out');
            badge.classList.remove('stock-low');
        } else if (availableStock <= 3) {
            badge.textContent = `Apenas ${availableStock} disponível`;
            badge.classList.add('stock-low');
            badge.classList.remove('stock-out');
        } else {
            badge.textContent = `${availableStock} disponível`;
            badge.classList.remove('stock-low', 'stock-out');
        }
    });
}

function getSkuFromId(oldId: string): string {
    // Usar o mapeamento existente do script.js
    if (typeof window.SKU_MAPPING !== 'undefined') {
        return window.SKU_MAPPING[oldId] || oldId;
    }
    return oldId;
}

function showInventoryToast(message: string, type: 'success' | 'error' | 'warning' | 'info' = 'info'): void {
    // Remover toast existente
    const existingToast = document.getElementById('inventory-toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Criar novo toast
    const toast = document.createElement('div');
    toast.id = 'inventory-toast';
    toast.className = `inventory-toast toast-${type} show`;
    
    // Ícone baseado no tipo
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    toast.innerHTML = `
        <span class="toast-icon">${icons[type]}</span>
        <span class="toast-message">${message}</span>
    `;

    document.body.appendChild(toast);

    // Remover após 4 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

/**
 * Adicionar indicadores de estoque nos produtos
 */
function addStockIndicatorsToProducts(): void {
    const addButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-btn');
    
    addButtons.forEach(btn => {
        const card = btn.closest('.product-item, .product-card, [data-product-card]');
        const productId = (btn as HTMLElement).dataset.id || card?.getAttribute('data-id');
        
        if (productId) {
            updateProductStockBadges(productId);
            
            // Desabilitar botão se estoque zerado
            const availableStock = inventoryStore.getAvailableStock(productId);
            if (availableStock <= 0) {
                (btn as HTMLButtonElement).disabled = true;
                btn.classList.add('out-of-stock');
            }
        }
    });
}

/**
 * Inicialização automática quando o DOM estiver pronto
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initializeInventorySystem();
        
        // Adicionar indicadores de estoque aos produtos
        setTimeout(() => {
            addStockIndicatorsToProducts();
        }, 500);
    });
} else {
    initializeInventorySystem();
    
    // Adicionar indicadores de estoque aos produtos
    setTimeout(() => {
        addStockIndicatorsToProducts();
    }, 500);
}

// Exportar para uso global
if (typeof window !== 'undefined') {
    (window as any).inventoryIntegration = {
        initializeInventorySystem,
        updateProductStockBadges,
        addStockIndicatorsToProducts
    };
}

// Tipos globais para TypeScript
declare global {
    interface Window {
        addToCart: (productId: string, productName?: string, productImageSrc?: string) => void;
        removeFromCart: (productId: string) => void;
        renderCartItems: () => void;
        getCart: () => any[];
        SKU_MAPPING: Record<string, string>;
        inventoryIntegration: any;
    }
}

export { initializeInventorySystem, updateProductStockBadges, addStockIndicatorsToProducts };
