/**
 * Componente de UI: Countdown Timer para Reservas de Estoque
 * Sincronização Client-Side com animações de urgência
 */

import { inventoryStore } from './inventory-store';
import type { CartItem } from './inventory-types';

/**
 * Classe para gerenciar um countdown timer individual
 */
export class CountdownTimer {
    private element: HTMLElement;
    private expiresAt: Date;
    private animationFrameId: number | null = null;
    private warningThreshold: number;
    private onExpire?: () => void;
    private isDestroyed: boolean = false;

    constructor(
        element: HTMLElement,
        expiresAt: string | Date,
        onExpire?: () => void
    ) {
        this.element = element;
        this.expiresAt = typeof expiresAt === 'string' ? new Date(expiresAt) : expiresAt;
        this.onExpire = onExpire;
        this.warningThreshold = inventoryStore.getConfig().warningThreshold;

        this.start();
    }

    /**
     * Iniciar o timer usando requestAnimationFrame para performance
     */
    private start(): void {
        const tick = () => {
            if (this.isDestroyed) return;

            const timeRemaining = this.getTimeRemaining();

            if (timeRemaining <= 0) {
                this.handleExpiration();
                return;
            }

            this.render(timeRemaining);

            // Continuar animação
            this.animationFrameId = requestAnimationFrame(tick);
        };

        tick();
    }

    /**
     * Calcular tempo restante em milissegundos
     */
    private getTimeRemaining(): number {
        const now = new Date();
        return Math.max(0, this.expiresAt.getTime() - now.getTime());
    }

    /**
     * Renderizar o timer no elemento
     */
    private render(timeRemaining: number): void {
        const minutes = Math.floor(timeRemaining / 60000);
        const seconds = Math.floor((timeRemaining % 60000) / 1000);

        // Formatar texto
        const timeText = `${minutes}:${seconds.toString().padStart(2, '0')}`;

        // Atualizar conteúdo
        this.element.textContent = timeText;

        // Estado de urgência (< 1 minuto)
        if (timeRemaining <= this.warningThreshold) {
            this.element.classList.add('timer-warning');
            this.element.classList.add('timer-pulse');
        } else {
            this.element.classList.remove('timer-warning');
            this.element.classList.remove('timer-pulse');
        }

        // Estado crítico (< 30 segundos)
        if (timeRemaining <= 30000) {
            this.element.classList.add('timer-critical');
        } else {
            this.element.classList.remove('timer-critical');
        }
    }

    /**
     * Lidar com expiração do timer
     */
    private handleExpiration(): void {
        this.element.textContent = 'EXPIRADO';
        this.element.classList.add('timer-expired');
        this.element.classList.remove('timer-warning', 'timer-pulse', 'timer-critical');

        if (this.onExpire) {
            this.onExpire();
        }

        this.destroy();
    }

    /**
     * Atualizar o tempo de expiração (para renovação)
     */
    public updateExpiresAt(newExpiresAt: string | Date): void {
        this.expiresAt = typeof newExpiresAt === 'string' ? new Date(newExpiresAt) : newExpiresAt;
        this.element.classList.remove('timer-expired', 'timer-warning', 'timer-pulse', 'timer-critical');
    }

    /**
     * Destruir o timer (cleanup)
     */
    public destroy(): void {
        this.isDestroyed = true;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }
}

/**
 * Gerenciador de múltiplos timers no carrinho
 */
export class CartTimerManager {
    private timers: Map<string, CountdownTimer> = new Map();

    /**
     * Criar ou atualizar timer para um item do carrinho
     */
    public createOrUpdateTimer(
        itemId: string,
        expiresAt: string,
        elementId: string,
        onExpire?: () => void
    ): void {
        // Destruir timer existente se houver
        this.destroyTimer(itemId);

        // Encontrar elemento no DOM
        const element = document.getElementById(elementId);
        if (!element) {
            console.warn(`⚠️ Elemento ${elementId} não encontrado para timer`);
            return;
        }

        // Criar novo timer
        const timer = new CountdownTimer(element, expiresAt, onExpire);
        this.timers.set(itemId, timer);
    }

    /**
     * Renovar timer de um item
     */
    public renewTimer(itemId: string, newExpiresAt: string): void {
        const timer = this.timers.get(itemId);
        if (timer) {
            timer.updateExpiresAt(newExpiresAt);
        }
    }

    /**
     * Destruir timer específico
     */
    public destroyTimer(itemId: string): void {
        const timer = this.timers.get(itemId);
        if (timer) {
            timer.destroy();
            this.timers.delete(itemId);
        }
    }

    /**
     * Destruir todos os timers
     */
    public destroyAll(): void {
        this.timers.forEach(timer => timer.destroy());
        this.timers.clear();
    }
}

/**
 * Criar HTML para exibição do timer no item do carrinho
 */
export function createTimerHTML(reservationId: string, expiresAt: string): string {
    return `
        <div class="reservation-timer-container">
            <div class="timer-icon">⏱️</div>
            <span id="timer-${reservationId}" class="reservation-timer">
                Calculando...
            </span>
        </div>
    `;
}

/**
 * Criar HTML para botão de renovação
 */
export function createRenewButtonHTML(reservationId: string, isExpired: boolean = false): string {
    if (!isExpired) {
        return `
            <button class="renew-reservation-btn" data-reservation-id="${reservationId}" title="Adicionar +5 minutos">
                <i data-lucide="refresh-cw"></i>
                <span class="renew-text">Renovar</span>
            </button>
        `;
    }

    return `
        <button class="retry-reservation-btn" data-reservation-id="${reservationId}" title="Tentar reservar novamente">
            <i data-lucide="rotate-ccw"></i>
            <span class="retry-text">Tentar Novamente</span>
        </button>
    `;
}

/**
 * Renderizar item do carrinho com timer e controles de estoque
 */
export function renderCartItemWithTimer(item: CartItem, timerManager: CartTimerManager): string {
    const isExpired = item.isExpired || false;
    const expirationClass = isExpired ? 'cart-item-expired' : '';
    const expirationOverlay = isExpired ? '<div class="expired-overlay">RESERVA EXPIRADA</div>' : '';

    return `
        <div class="beach-cart-item ${expirationClass}" data-item-id="${item.id}">
            ${expirationOverlay}
            <div class="product-image-container">
                <div class="product-image">
                    ${item.imageSrc ? `<img src="${item.imageSrc}" alt="${item.name}">` : '👙'}
                </div>
                <div class="quantity-badge">${item.quantity}</div>
            </div>
            <div class="product-details">
                <div class="product-name">${item.name}</div>
                ${item.reservationId && item.expiresAt && !isExpired 
                    ? createTimerHTML(item.reservationId, item.expiresAt)
                    : ''
                }
                ${isExpired 
                    ? '<div class="expired-message">⚠️ Esta reserva expirou. Clique em "Tentar Novamente" para reservar novamente.</div>'
                    : ''
                }
            </div>
            <div class="product-controls">
                ${item.reservationId 
                    ? createRenewButtonHTML(item.reservationId, isExpired)
                    : ''
                }
                <button class="remove-btn" data-id="${item.id}">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        </div>
    `;
}

/**
 * Renderizar todos os itens do carrinho com timers
 */
export function renderCartWithTimers(
    container: HTMLElement,
    cart: CartItem[],
    timerManager: CartTimerManager
): void {
    // Destruir timers existentes
    timerManager.destroyAll();

    // Limpar container
    container.innerHTML = '';

    if (cart.length === 0) {
        const empty = document.createElement('div');
        empty.id = 'empty-cart-message';
        empty.className = 'empty-cart-message';
        empty.innerHTML = `
            <div class="empty-cart-icon">🏖️</div>
            <div>Seu carrinho está vazio</div>
            <div style="font-size: 0.875rem; margin-top: 0.5rem; opacity: 0.7;">
                Adicione alguns produtos para começar!
            </div>
        `;
        container.appendChild(empty);
        return;
    }

    // Renderizar cada item
    cart.forEach(item => {
        const div = document.createElement('div');
        div.innerHTML = renderCartItemWithTimer(item, timerManager);
        const itemElement = div.firstElementChild as HTMLElement;
        container.appendChild(itemElement);

        // Criar timer se houver reserva ativa
        if (item.reservationId && item.expiresAt && !item.isExpired) {
            setTimeout(() => {
                timerManager.createOrUpdateTimer(
                    item.id,
                    item.expiresAt!,
                    `timer-${item.reservationId}`,
                    () => {
                        // Callback de expiração
                        console.log(`⏰ Timer expirado para item ${item.id}`);
                        item.isExpired = true;
                        
                        // Re-renderizar o item como expirado
                        const itemElement = container.querySelector(`[data-item-id="${item.id}"]`);
                        if (itemElement) {
                            itemElement.classList.add('cart-item-expired');
                        }
                    }
                );
            }, 100); // Pequeno delay para garantir que o elemento está no DOM
        }
    });

    // Re-inicializar ícones Lucide
    if (typeof (window as any).lucide !== 'undefined') {
        (window as any).lucide.createIcons();
    }

    // Adicionar event listeners para botões de renovação e retry
    attachTimerEventListeners(container, timerManager);
}

/**
 * Adicionar event listeners para controles de timer
 */
function attachTimerEventListeners(container: HTMLElement, timerManager: CartTimerManager): void {
    // Botões de renovação
    container.querySelectorAll('.renew-reservation-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const reservationId = (btn as HTMLElement).dataset.reservationId;
            if (!reservationId) return;

            console.log('🔄 Renovando reserva:', reservationId);
            
            const result = inventoryStore.renewReservation(reservationId);
            
            if (result.success && result.reservation) {
                // Atualizar timer
                const cart = inventoryStore.getCart();
                const item = cart.find(i => i.reservationId === reservationId);
                if (item) {
                    item.expiresAt = result.reservation.expiresAt;
                    timerManager.renewTimer(item.id, result.reservation.expiresAt);
                }
                
                // Feedback visual
                showToast('✅ Reserva renovada por mais 5 minutos!', 'success');
            } else {
                showToast('❌ Não foi possível renovar a reserva', 'error');
            }
        });
    });

    // Botões de retry (para itens expirados)
    container.querySelectorAll('.retry-reservation-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            e.preventDefault();
            const reservationId = (btn as HTMLElement).dataset.reservationId;
            if (!reservationId) return;

            console.log('🔄 Tentando reservar novamente...');
            
            // Encontrar item no carrinho
            const cart = inventoryStore.getCart();
            const item = cart.find(i => i.reservationId === reservationId);
            
            if (!item) return;

            // Tentar nova reserva
            const result = inventoryStore.addToCart(item.id, item.name, item.imageSrc);
            
            if (result.success) {
                showToast('✅ Item reservado novamente!', 'success');
                // Re-renderizar carrinho
                const cartContainer = document.getElementById('cart-items-container');
                if (cartContainer) {
                    renderCartWithTimers(cartContainer, inventoryStore.getCart(), timerManager);
                }
            } else {
                showToast(`❌ ${result.error || 'Estoque indisponível'}`, 'error');
            }
        });
    });
}

/**
 * Exibir toast notification
 */
function showToast(message: string, type: 'success' | 'error' | 'info' = 'info'): void {
    // Remover toast existente
    const existingToast = document.getElementById('inventory-toast');
    if (existingToast) {
        existingToast.remove();
    }

    // Criar novo toast
    const toast = document.createElement('div');
    toast.id = 'inventory-toast';
    toast.className = `inventory-toast toast-${type}`;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Animar entrada
    setTimeout(() => toast.classList.add('show'), 10);

    // Remover após 3 segundos
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Exportar gerenciador global
export const cartTimerManager = new CartTimerManager();

// Para debug
if (typeof window !== 'undefined') {
    (window as any).cartTimerManager = cartTimerManager;
}
