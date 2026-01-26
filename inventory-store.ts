/**
 * Sistema de Gestão de Estoque com Reserva Temporária
 * Store Global - Single Source of Truth
 */

import {
    Product,
    Reservation,
    CartItem,
    InventoryState,
    InventoryConfig,
    ReservationStatus,
    OutOfStockError,
    ReservationExpiredError,
    ReservationNotFoundError,
    ReservationResult,
    StateChangeEvent
} from './inventory-types';

/**
 * InventoryStore - Gerenciador Global de Estoque
 * Implementa o padrão Reserve-then-Commit com TTL
 */
class InventoryStore {
    private state: InventoryState;
    private config: InventoryConfig;
    private reaperIntervalId: number | null = null;
    private listeners: Set<(event: StateChangeEvent) => void> = new Set();
    private sessionId: string;

    constructor(config?: Partial<InventoryConfig>) {
        // Configuração padrão
        this.config = {
            ttl: 5 * 60 * 1000,           // 5 minutos
            reaperInterval: 30 * 1000,    // 30 segundos
            warningThreshold: 60 * 1000,  // 1 minuto
            ...config
        };

        // Estado inicial
        this.state = {
            products: new Map(),
            reservations: new Map(),
            cart: []
        };

        // Session ID único para este navegador
        this.sessionId = this.getOrCreateSessionId();

        // Inicializar persistência
        this.loadState();

        // Iniciar o Reaper (Garbage Collector)
        this.startReaper();

        console.log('🏪 InventoryStore inicializado', {
            sessionId: this.sessionId,
            config: this.config
        });
    }

    // =============================
    // 2. GESTÃO DE SESSION ID
    // =============================

    private getOrCreateSessionId(): string {
        let sessionId = localStorage.getItem('inventory_session_id');
        if (!sessionId) {
            sessionId = this.generateUUID();
            localStorage.setItem('inventory_session_id', sessionId);
        }
        return sessionId;
    }

    private generateUUID(): string {
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = Math.random() * 16 | 0;
            const v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    // =============================
    // 3. PERSISTÊNCIA DE ESTADO
    // =============================

    private loadState(): void {
        try {
            // Carregar produtos
            const productsData = localStorage.getItem('inventory_products');
            if (productsData) {
                const products = JSON.parse(productsData);
                products.forEach((p: Product) => this.state.products.set(p.id, p));
            }

            // Carregar reservas
            const reservationsData = localStorage.getItem('inventory_reservations');
            if (reservationsData) {
                const reservations = JSON.parse(reservationsData);
                reservations.forEach((r: Reservation) => {
                    this.state.reservations.set(r.reservationId, r);
                });
            }

            // Carregar carrinho
            const cartData = localStorage.getItem('cart');
            if (cartData) {
                this.state.cart = JSON.parse(cartData);
            }

            console.log('📦 Estado carregado do localStorage');
        } catch (error) {
            console.error('❌ Erro ao carregar estado:', error);
        }
    }

    private saveState(): void {
        try {
            // Salvar produtos
            const products = Array.from(this.state.products.values());
            localStorage.setItem('inventory_products', JSON.stringify(products));

            // Salvar reservas
            const reservations = Array.from(this.state.reservations.values());
            localStorage.setItem('inventory_reservations', JSON.stringify(reservations));

            // Salvar carrinho
            localStorage.setItem('cart', JSON.stringify(this.state.cart));
        } catch (error) {
            console.error('❌ Erro ao salvar estado:', error);
        }
    }

    // =============================
    // 4. GESTÃO DE PRODUTOS
    // =============================

    /**
     * Inicializar ou atualizar produto no inventário
     */
    public initializeProduct(productId: string, name: string, totalStock: number, imageSrc?: string): void {
        const existingProduct = this.state.products.get(productId);
        
        if (existingProduct) {
            // Atualizar estoque total, mantendo availableStock proporcional
            const diff = totalStock - existingProduct.totalStock;
            existingProduct.totalStock = totalStock;
            existingProduct.availableStock += diff;
        } else {
            // Novo produto
            const product: Product = {
                id: productId,
                name,
                imageSrc,
                totalStock,
                availableStock: totalStock
            };
            this.state.products.set(productId, product);
        }

        this.saveState();
        this.emit({
            type: 'STOCK_UPDATED',
            payload: { productId },
            timestamp: new Date().toISOString()
        });
    }

    /**
     * Obter produto por ID
     */
    public getProduct(productId: string): Product | undefined {
        return this.state.products.get(productId);
    }

    /**
     * Obter estoque disponível de um produto
     */
    public getAvailableStock(productId: string): number {
        const product = this.state.products.get(productId);
        return product ? product.availableStock : 0;
    }

    // =============================
    // 5. TRANSAÇÃO DE RESERVA ATÔMICA
    // =============================

    /**
     * Tentar criar uma reserva de estoque
     * Implementa a lógica Reserve-then-Commit
     */
    public attemptReservation(productId: string, quantity: number = 1): ReservationResult {
        const product = this.state.products.get(productId);

        // Guard Clause 1: Produto não existe
        if (!product) {
            return {
                success: false,
                error: `Produto ${productId} não encontrado no inventário`
            };
        }

        // Guard Clause 2: Estoque insuficiente
        if (product.availableStock < quantity) {
            return {
                success: false,
                error: `Estoque insuficiente. Disponível: ${product.availableStock}, Solicitado: ${quantity}`
            };
        }

        // State Mutation: Decrementar estoque disponível
        product.availableStock -= quantity;

        // Persistence: Criar registro de reserva
        const now = new Date();
        const expiresAt = new Date(now.getTime() + this.config.ttl);

        const reservation: Reservation = {
            reservationId: this.generateUUID(),
            productId,
            sessionId: this.sessionId,
            quantity,
            createdAt: now.toISOString(),
            expiresAt: expiresAt.toISOString(),
            status: ReservationStatus.ACTIVE
        };

        this.state.reservations.set(reservation.reservationId, reservation);
        this.saveState();

        // Feedback: Emitir evento
        this.emit({
            type: 'RESERVATION_CREATED',
            payload: { reservation, product },
            timestamp: now.toISOString()
        });

        console.log('✅ Reserva criada:', {
            reservationId: reservation.reservationId,
            productId,
            quantity,
            expiresAt: reservation.expiresAt
        });

        return {
            success: true,
            reservation
        };
    }

    /**
     * Renovar uma reserva existente (Reset TTL)
     */
    public renewReservation(reservationId: string): ReservationResult {
        const reservation = this.state.reservations.get(reservationId);

        if (!reservation) {
            return {
                success: false,
                error: 'Reserva não encontrada'
            };
        }

        if (reservation.status !== ReservationStatus.ACTIVE) {
            return {
                success: false,
                error: `Reserva está ${reservation.status}`
            };
        }

        // Verificar se ainda há estoque disponível
        const product = this.state.products.get(reservation.productId);
        if (!product) {
            return {
                success: false,
                error: 'Produto não encontrado'
            };
        }

        // Renovar TTL
        const now = new Date();
        const expiresAt = new Date(now.getTime() + this.config.ttl);
        reservation.expiresAt = expiresAt.toISOString();

        this.saveState();

        console.log('🔄 Reserva renovada:', {
            reservationId,
            newExpiresAt: reservation.expiresAt
        });

        return {
            success: true,
            reservation
        };
    }

    /**
     * Completar uma reserva (transformar em pedido)
     */
    public completeReservation(reservationId: string): boolean {
        const reservation = this.state.reservations.get(reservationId);

        if (!reservation) {
            console.error('❌ Reserva não encontrada:', reservationId);
            return false;
        }

        if (reservation.status !== ReservationStatus.ACTIVE) {
            console.error('❌ Reserva não está ativa:', reservation.status);
            return false;
        }

        // Marcar como completada (não devolver ao estoque)
        reservation.status = ReservationStatus.COMPLETED;
        this.saveState();

        this.emit({
            type: 'RESERVATION_COMPLETED',
            payload: { reservationId, productId: reservation.productId },
            timestamp: new Date().toISOString()
        });

        console.log('✅ Reserva completada:', reservationId);
        return true;
    }

    /**
     * Cancelar uma reserva (devolver ao estoque)
     */
    public cancelReservation(reservationId: string): boolean {
        const reservation = this.state.reservations.get(reservationId);

        if (!reservation) {
            return false;
        }

        if (reservation.status === ReservationStatus.COMPLETED) {
            console.warn('⚠️ Não é possível cancelar reserva completada');
            return false;
        }

        // Devolver ao estoque
        const product = this.state.products.get(reservation.productId);
        if (product) {
            product.availableStock += reservation.quantity;
        }

        // Remover reserva
        this.state.reservations.delete(reservationId);
        this.saveState();

        console.log('❌ Reserva cancelada:', reservationId);
        return true;
    }

    // =============================
    // 6. MECANISMO REAPER (Garbage Collection)
    // =============================

    /**
     * Iniciar o worker de reconciliação de reservas expiradas
     */
    private startReaper(): void {
        if (this.reaperIntervalId) {
            return; // Já está rodando
        }

        this.reaperIntervalId = window.setInterval(() => {
            this.reconcileExpiredReservations();
        }, this.config.reaperInterval);

        console.log('🗑️ Reaper iniciado', {
            interval: this.config.reaperInterval
        });
    }

    /**
     * Parar o worker de reconciliação
     */
    public stopReaper(): void {
        if (this.reaperIntervalId) {
            clearInterval(this.reaperIntervalId);
            this.reaperIntervalId = null;
            console.log('🛑 Reaper parado');
        }
    }

    /**
     * Reconciliar reservas expiradas (Rollback Logic)
     */
    private reconcileExpiredReservations(): void {
        const now = new Date();
        let expiredCount = 0;

        this.state.reservations.forEach((reservation) => {
            // Verificar apenas reservas ativas
            if (reservation.status !== ReservationStatus.ACTIVE) {
                return;
            }

            // Verificar se expirou
            const expiresAt = new Date(reservation.expiresAt);
            if (now > expiresAt) {
                // Marcar como expirada
                reservation.status = ReservationStatus.EXPIRED;

                // Devolver ao pool de estoque
                const product = this.state.products.get(reservation.productId);
                if (product) {
                    product.availableStock += reservation.quantity;
                }

                // Atualizar carrinho (marcar item como expirado)
                const cartItem = this.state.cart.find(item => item.reservationId === reservation.reservationId);
                if (cartItem) {
                    cartItem.isExpired = true;
                }

                expiredCount++;

                // Emitir evento
                this.emit({
                    type: 'RESERVATION_EXPIRED',
                    payload: {
                        reservationId: reservation.reservationId,
                        productId: reservation.productId
                    },
                    timestamp: now.toISOString()
                });

                console.log('⏰ Reserva expirada:', {
                    reservationId: reservation.reservationId,
                    productId: reservation.productId
                });
            }
        });

        if (expiredCount > 0) {
            this.saveState();
            console.log(`🗑️ ${expiredCount} reserva(s) expirada(s) e reconciliada(s)`);
        }
    }

    // =============================
    // 7. GESTÃO DO CARRINHO
    // =============================

    /**
     * Adicionar item ao carrinho com reserva de estoque
     */
    public addToCart(productId: string, name: string, imageSrc?: string): ReservationResult {
        // Verificar se já existe no carrinho
        const existingItem = this.state.cart.find(item => item.id === productId && !item.isExpired);

        if (existingItem) {
            // Já existe, incrementar quantidade e criar nova reserva
            const result = this.attemptReservation(productId, 1);
            
            if (result.success && result.reservation) {
                existingItem.quantity += 1;
                // Manter a reserva mais antiga como referência principal
                if (!existingItem.reservationId) {
                    existingItem.reservationId = result.reservation.reservationId;
                    existingItem.expiresAt = result.reservation.expiresAt;
                }
                this.saveState();
            }
            
            return result;
        } else {
            // Novo item, tentar reservar
            const result = this.attemptReservation(productId, 1);
            
            if (result.success && result.reservation) {
                const cartItem: CartItem = {
                    id: productId,
                    name,
                    imageSrc,
                    quantity: 1,
                    reservationId: result.reservation.reservationId,
                    expiresAt: result.reservation.expiresAt,
                    isExpired: false
                };
                
                this.state.cart.push(cartItem);
                this.saveState();
            }
            
            return result;
        }
    }

    /**
     * Remover item do carrinho e cancelar reserva
     */
    public removeFromCart(productId: string): void {
        const itemIndex = this.state.cart.findIndex(item => item.id === productId);
        
        if (itemIndex === -1) return;
        
        const item = this.state.cart[itemIndex];
        
        if (item.quantity > 1) {
            // Decrementar quantidade
            item.quantity -= 1;
            
            // Cancelar uma reserva associada
            if (item.reservationId) {
                this.cancelReservation(item.reservationId);
            }
        } else {
            // Remover completamente
            if (item.reservationId) {
                this.cancelReservation(item.reservationId);
            }
            this.state.cart.splice(itemIndex, 1);
        }
        
        this.saveState();
    }

    /**
     * Obter carrinho atual
     */
    public getCart(): CartItem[] {
        return [...this.state.cart];
    }

    /**
     * Limpar carrinho completamente
     */
    public clearCart(): void {
        // Cancelar todas as reservas
        this.state.cart.forEach(item => {
            if (item.reservationId) {
                this.cancelReservation(item.reservationId);
            }
        });
        
        this.state.cart = [];
        this.saveState();
    }

    /**
     * Finalizar compra (completar todas as reservas)
     */
    public checkout(): boolean {
        try {
            // Completar todas as reservas ativas
            this.state.cart.forEach(item => {
                if (item.reservationId && !item.isExpired) {
                    this.completeReservation(item.reservationId);
                }
            });
            
            // Limpar carrinho
            this.state.cart = [];
            this.saveState();
            
            return true;
        } catch (error) {
            console.error('❌ Erro no checkout:', error);
            return false;
        }
    }

    // =============================
    // 8. SISTEMA DE EVENTOS (Observer Pattern)
    // =============================

    /**
     * Adicionar listener para mudanças de estado
     */
    public subscribe(listener: (event: StateChangeEvent) => void): () => void {
        this.listeners.add(listener);
        
        // Retornar função de cleanup
        return () => {
            this.listeners.delete(listener);
        };
    }

    /**
     * Emitir evento para todos os listeners
     */
    private emit(event: StateChangeEvent): void {
        this.listeners.forEach(listener => {
            try {
                listener(event);
            } catch (error) {
                console.error('❌ Erro no listener:', error);
            }
        });
    }

    // =============================
    // 9. UTILITÁRIOS
    // =============================

    /**
     * Obter tempo restante de uma reserva em ms
     */
    public getTimeRemaining(reservationId: string): number {
        const reservation = this.state.reservations.get(reservationId);
        if (!reservation) return 0;
        
        const now = new Date();
        const expiresAt = new Date(reservation.expiresAt);
        return Math.max(0, expiresAt.getTime() - now.getTime());
    }

    /**
     * Verificar se está no limiar de aviso
     */
    public isWarningThreshold(reservationId: string): boolean {
        const timeRemaining = this.getTimeRemaining(reservationId);
        return timeRemaining > 0 && timeRemaining <= this.config.warningThreshold;
    }

    /**
     * Obter configuração atual
     */
    public getConfig(): InventoryConfig {
        return { ...this.config };
    }

    /**
     * Destruir o store (cleanup)
     */
    public destroy(): void {
        this.stopReaper();
        this.listeners.clear();
        console.log('💀 InventoryStore destruído');
    }
}

// =============================
// EXPORTAR INSTÂNCIA SINGLETON
// =============================

export const inventoryStore = new InventoryStore();

// Para debug no console
if (typeof window !== 'undefined') {
    (window as any).inventoryStore = inventoryStore;
}

export default inventoryStore;
