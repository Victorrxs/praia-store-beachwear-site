/**
 * Sistema de Gestão de Estoque com Reserva Temporária (TTL Hold Pattern)
 * Arquitetura: Reserve-then-Commit Pattern
 */

// =============================
// 1. DEFINIÇÕES DE TIPOS (Type Definitions)
// =============================

/**
 * Status possíveis de uma reserva
 */
export enum ReservationStatus {
    ACTIVE = 'ACTIVE',       // Reserva ativa e válida
    EXPIRED = 'EXPIRED',     // Reserva expirada (TTL ultrapassado)
    COMPLETED = 'COMPLETED'  // Reserva transformada em pedido
}

/**
 * Entidade de Produto com controle de estoque
 */
export interface Product {
    id: string;                    // ID único do produto (SKU)
    name: string;                  // Nome do produto
    imageSrc?: string;             // URL da imagem
    totalStock: number;            // Estoque físico total
    availableStock: number;        // Estoque lógico/calculado (totalStock - reservas ativas)
}

/**
 * Entidade de Reserva Imutável
 */
export interface Reservation {
    reservationId: string;         // UUID v4
    productId: string;             // Foreign Key para Product
    sessionId: string;             // ID da sessão ou usuário
    quantity: number;              // Quantidade reservada
    createdAt: string;             // Timestamp ISO 8601
    expiresAt: string;             // Timestamp ISO 8601 (createdAt + TTL)
    status: ReservationStatus;     // Status atual da reserva
}

/**
 * Item do carrinho com informação de reserva
 */
export interface CartItem {
    id: string;                    // Product ID
    name: string;                  // Nome do produto
    imageSrc?: string;             // URL da imagem
    quantity: number;              // Quantidade
    reservationId?: string;        // ID da reserva associada
    expiresAt?: string;            // Timestamp de expiração
    isExpired?: boolean;           // Flag visual de expiração
}

/**
 * Estado global do Store de Inventário
 */
export interface InventoryState {
    products: Map<string, Product>;           // Mapa de produtos por ID
    reservations: Map<string, Reservation>;   // Mapa de reservas por reservationId
    cart: CartItem[];                          // Carrinho de compras
}

/**
 * Configuração do sistema de estoque
 */
export interface InventoryConfig {
    ttl: number;                   // Time-To-Live em milissegundos (padrão: 5 minutos)
    reaperInterval: number;        // Intervalo do garbage collector (padrão: 30 segundos)
    warningThreshold: number;      // Limiar de aviso em ms (padrão: 60 segundos)
}

/**
 * Erros customizados
 */
export class OutOfStockError extends Error {
    constructor(productId: string) {
        super(`Produto ${productId} está fora de estoque`);
        this.name = 'OutOfStockError';
    }
}

export class ReservationExpiredError extends Error {
    constructor(reservationId: string) {
        super(`Reserva ${reservationId} expirou`);
        this.name = 'ReservationExpiredError';
    }
}

export class ReservationNotFoundError extends Error {
    constructor(reservationId: string) {
        super(`Reserva ${reservationId} não encontrada`);
        this.name = 'ReservationNotFoundError';
    }
}

/**
 * Resultado de operação de reserva
 */
export interface ReservationResult {
    success: boolean;
    reservation?: Reservation;
    error?: string;
}

/**
 * Evento de mudança de estado
 */
export interface StateChangeEvent {
    type: 'RESERVATION_CREATED' | 'RESERVATION_EXPIRED' | 'RESERVATION_COMPLETED' | 'STOCK_UPDATED';
    payload: any;
    timestamp: string;
}
