// =============================
// CARRINHO COM LOCALSTORAGE (ÚNICA FONTE)
// =============================

// Persistência
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// UI: contador
function updateCartCount() {
    const cart = getCart();
    const countSpan = document.getElementById("cart-count");
    if (countSpan) {
        const total = cart.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
        countSpan.textContent = total > 0 ? String(total) : "";
        countSpan.classList.toggle("visible", total > 0);
    }
}

// Operações de carrinho
function addToCart(productId, productName, productImageSrc) {
    if (!productId) return;
    let cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity = (Number(existing.quantity) || 0) + 1;
        if (!existing.imageSrc && productImageSrc) existing.imageSrc = productImageSrc;
        if (!existing.name && productName) existing.name = productName;
    } else {
        cart.push({ id: productId, name: productName || "Produto", imageSrc: productImageSrc || "", quantity: 1 });
    }
    saveCart(cart);
    updateCartCount();
}

function removeFromCart(productId) {
    if (!productId) return;
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    const q = Number(item.quantity) || 0;
    if (q > 1) {
        item.quantity = q - 1;
    } else {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart(cart);
    updateCartCount();
    renderCartItems();
}

// Renderização da lista
function renderCartItems() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;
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
        div.className = "beach-cart-item";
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
        container.appendChild(div);
    });

    // Remoção por botão (após render)
    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const id = e.currentTarget.dataset.id;
            removeFromCart(id);
        });
    });

    if (typeof lucide !== "undefined") lucide.createIcons();
}

// Helpers
function isCartOpen() {
    const overlay = document.getElementById("cart-overlay");
    const sidebar = document.getElementById("cart-sidebar");
    return !!(overlay?.classList.contains("is-visible") && sidebar?.classList.contains("is-open"));
}

// =============================
// WHATSAPP CHECKOUT
// =============================
// 🔧 CONFIGURAÇÃO: Altere o número abaixo para o número desejado
// Formato: código do país + DDD + número (sem espaços ou caracteres especiais)
// Exemplo: '5581996992616' para +55 (81) 99699-2616
const WHATSAPP_NUMBER = '5581996992616';

// Mapeamento de IDs antigos para SKUs novos
const SKU_MAPPING = {
    // Biquínis
    'b1': 'BIQ-001', 'b2': 'BIQ-002', 'b3': 'BIQ-003', 'b4': 'BIQ-004', 'b5': 'BIQ-005',
    'b6': 'BIQ-006', 'b7': 'BIQ-007', 'b8': 'BIQ-008', 'b9': 'BIQ-009', 'b10': 'BIQ-010',
    'b11': 'BIQ-011', 'b12': 'BIQ-012', 'b13': 'BIQ-013', 'b14': 'BIQ-014', 'b15': 'BIQ-015',
    'b16': 'BIQ-016', 'b17': 'BIQ-017', 'b18': 'BIQ-018', 'b19': 'BIQ-019', 'b20': 'BIQ-020',
    'b21': 'BIQ-021', 'b22': 'BIQ-022', 'b23': 'BIQ-023', 'b24': 'BIQ-024', 'b25': 'BIQ-025',
    'b26': 'BIQ-026', 'b27': 'BIQ-027', 'b28': 'BIQ-028', 'b29': 'BIQ-029', 'b30': 'BIQ-030',
    'b31': 'BIQ-031', 'b32': 'BIQ-032', 'b33': 'BIQ-033', 'b34': 'BIQ-034', 'b35': 'BIQ-035',
    'b36': 'BIQ-036', 'b37': 'BIQ-037', 'b38': 'BIQ-038', 'b39': 'BIQ-039', 'b40': 'BIQ-040',
    'b41': 'BIQ-041', 'b42': 'BIQ-042', 'b43': 'BIQ-043', 'b44': 'BIQ-044', 'b45': 'BIQ-045', 'b46': 'BIQ-046',
    
    // Maiôs
    'm1': 'MAI-001', 'm2': 'MAI-002', 'm3': 'MAI-003', 'm4': 'MAI-004', 'm5': 'MAI-005',
    'm6': 'MAI-006', 'm7': 'MAI-007', 'm8': 'MAI-008', 'm9': 'MAI-009', 'm10': 'MAI-010',
    'm11': 'MAI-011', 'm12': 'MAI-012', 'm13': 'MAI-013', 'm14': 'MAI-014', 'm15': 'MAI-015',
    'm16': 'MAI-016', 'm17': 'MAI-017', 'm18': 'MAI-018', 'm19': 'MAI-019', 'm20': 'MAI-020',
    'm21': 'MAI-021', 'm22': 'MAI-022', 'm23': 'MAI-023', 'm24': 'MAI-024',
    'm-hover-azul': 'MAI-025', 'm-hover-azul-escuro': 'MAI-026', 
    'm-hover-branco': 'MAI-027', 'm-hover-rosa': 'MAI-028', 'm-hover-azul-laranja': 'MAI-029',
    
    // Saídas de Banho
    's1': 'SDB-001', 's2': 'SDB-002', 's3': 'SDB-003', 's4': 'SDB-004', 's5': 'SDB-005',
    's6': 'SDB-006', 's7': 'SDB-007', 's8': 'SDB-008', 's9': 'SDB-009',
    
    // Infantil
    'inf1': 'INF-BIQ-001', 'inf2': 'INF-MAI-001', 'inf3': 'INF-BIQ-002', 'inf4': 'INF-MAI-002',
    'inf5': 'INF-UV-001', 'inf6': 'INF-BIQ-003', 'inf7': 'INF-MAI-003', 'inf8': 'INF-UV-002',
    'inf9': 'INF-BIQ-004', 'inf10': 'INF-MAI-004', 'inf11': 'INF-UV-003', 'inf12': 'INF-BIQ-005',
    'inf13': 'INF-MAI-005', 'inf14': 'INF-UV-004', 'inf15': 'INF-BIQ-006', 'inf16': 'INF-MAI-006',
    'inf17': 'INF-UV-005', 'inf18': 'INF-BIQ-007', 'inf19': 'INF-MAI-007', 'inf20': 'INF-UV-006',
    'inf21': 'INF-BIQ-008', 'inf22': 'INF-MAI-008', 'inf23': 'INF-UV-007', 'inf24': 'INF-BIQ-009',
    'inf25': 'INF-MAI-009', 'inf26': 'INF-UV-008', 'inf27': 'INF-BIQ-010', 'inf28': 'INF-MAI-010',
    'inf29': 'INF-UV-009', 'inf30': 'INF-BIQ-011', 'inf31': 'INF-MAI-011', 'inf32': 'INF-UV-010',
    'inf33': 'INF-UV-011'
};

function getSkuFromId(oldId) {
    return SKU_MAPPING[oldId] || oldId;
}

function generateWhatsAppMessage() {
    const cart = getCart();
    
    if (cart.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    let message = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
    cart.forEach(item => {
        const quantity = item.quantity || 1;
        const oldId = item.id || 'sem-id';
        const sku = getSkuFromId(oldId);
        message += `- ${item.name} [Código: ${sku}] (${quantity}x)\n`;
    });

    const totalItems = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
    message += `\n📦 Total de itens: ${totalItems}`;
    message += `\n🏷️ Produtos: ${cart.length}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    console.log('📱 Abrindo WhatsApp com mensagem:', message);
    window.open(whatsappUrl, '_blank');
}

// =============================
document.addEventListener("DOMContentLoaded", () => {
    const cartButton = document.getElementById("shopping-bag-btn");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartSidebar = document.getElementById("cart-sidebar");
    const closeButton = document.getElementById("close-cart-btn");
    const continueBtn = document.getElementById("continue-shopping-btn");
    const whatsappCheckoutBtn = document.getElementById("whatsapp-checkout-btn");

    // Abrir carrinho
    if (cartButton && cartOverlay && cartSidebar) {
        cartButton.addEventListener("click", () => {
            renderCartItems();
            cartOverlay.classList.add("is-visible");
            cartSidebar.classList.add("is-open");
        }, { once: false });
    }

    // Fechar carrinho (X e continuar)
    if (closeButton) {
        closeButton.addEventListener("click", () => {
            cartOverlay.classList.remove("is-visible");
            cartSidebar.classList.remove("is-open");
        });
    }
    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            cartOverlay.classList.remove("is-visible");
            cartSidebar.classList.remove("is-open");
        });
    }

    // Fechar clicando no overlay fora do sidebar
    if (cartOverlay) {
        cartOverlay.addEventListener("click", e => {
            if (e.target === cartOverlay) {
                cartOverlay.classList.remove("is-visible");
                cartSidebar?.classList.remove("is-open");
            }
        });
    }
    
    // BOTÃO WHATSAPP - IMPORTANTE!
    if (whatsappCheckoutBtn) {
        whatsappCheckoutBtn.addEventListener("click", (e) => {
            console.log('🔘 Botão WhatsApp clicado!');
            e.preventDefault();
            generateWhatsAppMessage();
        });
        console.log('✅ Listener do WhatsApp configurado com sucesso');
    } else {
        console.error('❌ Botão whatsapp-checkout-btn NÃO encontrado no DOM!');
    }

    // Clique em adicionar (suporta .add-to-cart e .add-to-cart-btn)
    const addButtons = document.querySelectorAll('.add-to-cart, .add-to-cart-btn');
    addButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.product-item, .product-card, [data-product-card]');
            const id = btn.dataset.id || card?.dataset?.id;
            const name = btn.dataset.name || card?.dataset?.name || card?.querySelector('h3')?.textContent?.trim();
            const image =
                btn.dataset.image ||
                btn.dataset.imageSrc ||
                card?.dataset?.image ||
                card?.dataset?.imageSrc ||
                card?.querySelector('img')?.src;

            addToCart(id, name, image);
            if (isCartOpen()) renderCartItems();
        });
    });

    // Estado inicial
    updateCartCount();
});
// =============================
// HARD PATCH: Garantir 1 item por clique e render correto (intercepta cliques duplicados)
// =============================
(function () {
    'use strict';
    if (window.__CM_HARDPATCH__) return; // evita dupla aplicação
    window.__CM_HARDPATCH__ = true;

    // Helpers isolados deste patch
    function hpGetCart() {
        try { return JSON.parse(localStorage.getItem('cart')) || []; } catch (_) { return []; }
    }
    function hpSaveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    function hpIsOpen() {
        const o = document.getElementById('cart-overlay');
        const s = document.getElementById('cart-sidebar');
        return !!(o?.classList.contains('is-visible') && s?.classList.contains('is-open'));
    }
    function hpUpdateCount() {
        const cart = hpGetCart();
        const span = document.getElementById('cart-count');
        if (!span) return;
        const total = cart.reduce((a, it) => a + (Number(it.quantity) || 0), 0);
        span.textContent = total > 0 ? String(total) : '';
        span.classList.toggle('visible', total > 0);
    }
    function hpRender() {
        const container = document.getElementById('cart-items-container');
        if (!container) return;
        const cart = hpGetCart();
        container.innerHTML = '';
        if (cart.length === 0) {
            const empty = document.createElement('div');
            empty.id = 'empty-cart-message';
            empty.className = 'empty-cart-message';
            empty.innerHTML = '<div class="empty-cart-icon">🏖️</div><div>Seu carrinho está vazio</div><div style="font-size: 0.875rem; margin-top: 0.5rem; opacity: 0.7;">Adicione alguns produtos para começar!</div>';
            container.appendChild(empty);
            if (typeof lucide !== 'undefined') lucide.createIcons();
            return;
        }
        const frag = document.createDocumentFragment();
        cart.forEach((item) => {
            const el = document.createElement('div');
            el.className = 'beach-cart-item';
            el.innerHTML = `
                <div class="product-image-container">
                    <div class="product-image">${item.imageSrc ? `<img src="${item.imageSrc}" alt="${item.name}">` : '👙'}</div>
                    <div class="quantity-badge">${Number(item.quantity) || 0}</div>
                </div>
                <div class="product-details">
                    <div class="product-name">${item.name}</div>
                </div>
                <div class="product-controls">
                    <button class="remove-btn" data-id="${item.id}"><i data-lucide="trash-2"></i></button>
                </div>`;
            frag.appendChild(el);
        });
        container.appendChild(frag);
        container.querySelectorAll('.remove-btn').forEach((btn) => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                hpRemove(id);
            });
        });
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
    function deriveFrom(btn) {
        const card = btn.closest('.product-item, .product-card, [data-product-card]');
        const id = btn.dataset.id || card?.dataset?.id;
        const name = btn.dataset.name || card?.dataset?.name || card?.querySelector('h3')?.textContent?.trim() || 'Produto';
        const image = btn.dataset.image || btn.dataset.imageSrc || btn.getAttribute('data-image') || btn.getAttribute('data-image-src') || card?.dataset?.image || card?.dataset?.imageSrc || card?.querySelector('img')?.src || '';
        return { id, name, image };
    }
    function hpAdd(id, name, image) {
        if (!id) return;
        const cart = hpGetCart();
        const ex = cart.find((i) => i.id === id);
        if (ex) {
            ex.quantity = (Number(ex.quantity) || 0) + 1;
            if (!ex.name && name) ex.name = name;
            if (!ex.imageSrc && image) ex.imageSrc = image;
        } else {
            cart.push({ id, name: name || 'Produto', imageSrc: image || '', quantity: 1 });
        }
        hpSaveCart(cart);
        hpUpdateCount();
    }
    function hpRemove(id) {
        if (!id) return;
        const cart = hpGetCart();
        const idx = cart.findIndex((i) => i.id === id);
        if (idx === -1) return;
        const it = cart[idx];
        const q = Number(it.quantity) || 0;
        if (q > 1) it.quantity = q - 1; else cart.splice(idx, 1);
        hpSaveCart(cart);
        hpUpdateCount();
        hpRender();
    }

    // Sobrescreve as funções globais para garantir comportamento correto
    window.updateCartCount = hpUpdateCount;
    window.renderCartItems = hpRender;
    window.removeFromCart = hpRemove;
    window.addToCart = hpAdd;

    // Intercepta o clique nos botões de adicionar antes dos outros listeners
    if (!window.__CM_ADD_CAPTURE_BOUND__) {
        window.__CM_ADD_CAPTURE_BOUND__ = true;
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.add-to-cart, .add-to-cart-btn');
            if (!btn) return;
            // Evita execução de handlers duplicados já presentes no arquivo
            e.preventDefault();
            e.stopPropagation();
            if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
            const data = deriveFrom(btn);
            if (!data.id) return;
            hpAdd(data.id, data.name, data.image);
            if (hpIsOpen()) hpRender();
        }, true); // capture: true
    }

    // Estado inicial garantido
    try { hpUpdateCount(); } catch (_) {}
})();

    // =============================
    // MOBILE MENU PATCH: restaurar funcionamento do hambúrguer
    // =============================
    (function(){
        'use strict';
        if (window.__CM_MOBILEMENU_PATCH__) return;
        window.__CM_MOBILEMENU_PATCH__ = true;

        function bindMobileMenu(){
            const btn = document.getElementById('menu-toggle');
            const menu = document.getElementById('mobile-menu');
            if (!btn || !menu) return;

            // Acessibilidade
            btn.setAttribute('aria-controls', 'mobile-menu');
            if (!btn.hasAttribute('aria-expanded')) btn.setAttribute('aria-expanded', 'false');

            const closeMenu = () => {
                menu.classList.add('hidden');
                btn.classList.remove('active');
                btn.setAttribute('aria-expanded', 'false');
            };
            const openMenu = () => {
                menu.classList.remove('hidden');
                btn.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            };

            btn.addEventListener('click', (e) => {
                // Evitar cliques fantasmas em mobile
                e.preventDefault();
                // Impede que o clique no botão seja interpretado como clique fora
                e.stopPropagation();
                const isOpen = !menu.classList.contains('hidden');
                isOpen ? closeMenu() : openMenu();
            });

            // Fechar ao clicar em qualquer link do menu
            menu.addEventListener('click', (e) => {
                const link = e.target.closest('a');
                if (link) closeMenu();
            });

            // Fecha ao clicar fora do menu (em qualquer lugar do documento)
            document.addEventListener('click', (e) => {
                // Só agir se o menu estiver aberto
                if (menu.classList.contains('hidden')) return;
                const clickedInsideMenu = menu.contains(e.target);
                const clickedOnButton = btn.contains(e.target);
                if (!clickedInsideMenu && !clickedOnButton) {
                    closeMenu();
                }
            });

            // Fecha ao rolar a página
            window.addEventListener('scroll', () => {
                if (!menu.classList.contains('hidden')) {
                    closeMenu();
                }
            }, { passive: true });

            // Garantir estado correto em breakpoints lg+
            window.addEventListener('resize', () => {
                if (window.innerWidth >= 1024) {
                    closeMenu();
                }
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', bindMobileMenu);
        } else {
            bindMobileMenu();
        }
    })();
// =============================
// CARRINHO COM LOCALSTORAGE
// =============================

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const countSpan = document.getElementById("cart-count");
    if (countSpan) {
        const total = cart.reduce((acc, item) => acc + item.quantity, 0);
        countSpan.textContent = total > 0 ? total : "";
        countSpan.classList.toggle("visible", total > 0);
    }
}

function addToCart(productId, productName, productImageSrc) {
    let cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: productId, name: productName, imageSrc: productImageSrc, quantity: 1 });
    }
    saveCart(cart);
    updateCartCount();
}

function removeFromCart(productId) {
    let cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    if (item.quantity > 1) {
        item.quantity -= 1;
    } else {
        cart = cart.filter(i => i.id !== productId);
    }

    saveCart(cart);
    updateCartCount();
    renderCartItems();
}

function renderCartItems() {
    const container = document.getElementById("cart-items-container");
    if (!container) return;
    const cart = getCart();
    container.innerHTML = "";

    if (cart.length === 0) {
        // Recria a mensagem de carrinho vazio dentro do container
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
        div.className = "beach-cart-item";
        div.innerHTML = `
            <div class="product-image-container">
                <div class="product-image">
                    ${item.imageSrc ? `<img src="${item.imageSrc}" alt="${item.name}">` : "👙"}
                </div>
                <div class="quantity-badge">${item.quantity}</div>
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
        container.appendChild(div);
    });

    document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", e => {
            const id = e.currentTarget.dataset.id;
            removeFromCart(id);
        });
    });

    if (typeof lucide !== "undefined") lucide.createIcons();
}

// =============================
// ABRIR E FECHAR O CARRINHO
// =============================

document.addEventListener("DOMContentLoaded", () => {
    const cartButton = document.getElementById("shopping-bag-btn");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartSidebar = document.getElementById("cart-sidebar");
    const closeButton = document.getElementById("close-cart-btn");
    const continueBtn = document.getElementById("continue-shopping-btn");

    if (cartButton && cartOverlay && cartSidebar) {
        cartButton.addEventListener("click", () => {
            renderCartItems();
            cartOverlay.classList.add("is-visible");
            cartSidebar.classList.add("is-open");
        });
    }

    if (closeButton) {
        closeButton.addEventListener("click", () => {
            cartOverlay.classList.remove("is-visible");
            cartSidebar.classList.remove("is-open");
        });
    }

    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            cartOverlay.classList.remove("is-visible");
            cartSidebar.classList.remove("is-open");
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", e => {
            if (e.target === cartOverlay) {
                cartOverlay.classList.remove("is-visible");
                cartSidebar.classList.remove("is-open");
            }
        });
    }

        const addButtons = document.querySelectorAll(".add-to-cart, .add-to-cart-btn");
        addButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const card = btn.closest('.product-item, .product-card, [data-product-card]');
                const id = btn.dataset.id || card?.dataset?.id;
                const name = btn.dataset.name || card?.dataset?.name || card?.querySelector('h3')?.textContent?.trim();
                const image =
                    btn.dataset.image ||
                    btn.dataset.imageSrc ||
                    card?.dataset?.image ||
                    card?.dataset?.imageSrc ||
                    card?.querySelector('img')?.src;

                addToCart(id, name, image);

                // Se o carrinho já estiver aberto, re-renderiza para evitar aparecer vazio
                const cartOverlayIsOpen = cartOverlay?.classList?.contains("is-visible");
                const cartSidebarIsOpen = cartSidebar?.classList?.contains("is-open");
                if (cartOverlayIsOpen && cartSidebarIsOpen) {
                    renderCartItems();
                }
            });
        });

    updateCartCount();
});
// =============================
// CARRINHO LATERAL PERSISTENTE
// Corais Maritimus — compatível com Vite
// Mantém: overlay, sidebar, contador e ícones Lucide
// =============================

(function () {
    "use strict";

    // ---------------------------------
    // Configurações e utilitários
    // ---------------------------------
    const STORAGE_KEY = "cart"; // manter chave existente para não quebrar dados
    const overlayVisibleClass = "is-visible";
    const sidebarOpenClass = "is-open";

    const qs = (sel, root = document) => root.querySelector(sel);
    const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

    function safeParse(json, fallback) {
        try {
            return JSON.parse(json);
        } catch (_) {
            return fallback;
        }
    }

    // ---------------------------------
    // Estado do carrinho (localStorage)
    // ---------------------------------
    function getCart() {
        return safeParse(localStorage.getItem(STORAGE_KEY), []) || [];
    }

    function saveCart(cart) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    }

    function getTotalCount(cart = getCart()) {
        return cart.reduce((acc, item) => acc + (Number(item.quantity) || 0), 0);
    }

    // ---------------------------------
    // UI: contador e renderização
    // ---------------------------------
    function updateCartCount() {
        const countSpan = qs("#cart-count");
        if (!countSpan) return;
        const total = getTotalCount();
        countSpan.textContent = total > 0 ? String(total) : "";
        countSpan.classList.toggle("visible", total > 0);
    }

    function renderCartItems() {
        const container = qs("#cart-items-container");
        const emptyMessage = qs("#empty-cart-message");
        if (!container) return;

        const cart = getCart();
        container.innerHTML = "";

        if (emptyMessage) {
            emptyMessage.style.display = cart.length === 0 ? "block" : "none";
        }

        if (cart.length === 0) {
            // nada para renderizar
            if (window.lucide && typeof window.lucide.createIcons === "function") {
                window.lucide.createIcons();
            }
            return;
        }

        const frag = document.createDocumentFragment();
        cart.forEach((item) => {
            const div = document.createElement("div");
            div.className = "beach-cart-item";
            const safeName = String(item.name || "Produto");
            const safeImg = item.imageSrc ? `<img src="${item.imageSrc}" alt="${safeName}">` : "👙";
            div.innerHTML = `
                <div class="product-image-container">
                    <div class="product-image">${safeImg}</div>
                    <div class="quantity-badge">${Number(item.quantity) || 0}</div>
                </div>
                <div class="product-details">
                    <div class="product-name">${safeName}</div>
                </div>
                <div class="product-controls">
                    <button class="remove-btn" data-id="${item.id}">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;
            frag.appendChild(div);
        });

        container.appendChild(frag);

        // Atualiza ícones Lucide
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    // ---------------------------------
    // Operações do carrinho
    // ---------------------------------
    function addToCart(productId, productName, productImageSrc) {
        if (!productId) return;
        const cart = getCart();
        const existing = cart.find((i) => i.id === productId);
        if (existing) {
            existing.quantity = (Number(existing.quantity) || 0) + 1;
            // Atualiza imagem/nome se estiverem faltando
            if (!existing.imageSrc && productImageSrc) existing.imageSrc = productImageSrc;
            if (!existing.name && productName) existing.name = productName;
        } else {
            cart.push({
                id: productId,
                name: productName || "Produto",
                imageSrc: productImageSrc || "",
                quantity: 1,
            });
        }
        saveCart(cart);
        updateCartCount();
    }

    function removeFromCart(productId) {
        if (!productId) return;
        const cart = getCart();
        const idx = cart.findIndex((i) => i.id === productId);
        if (idx === -1) return;

        const item = cart[idx];
        const qty = Number(item.quantity) || 0;
        if (qty > 1) {
            item.quantity = qty - 1;
        } else {
            cart.splice(idx, 1);
        }
        saveCart(cart);
        updateCartCount();
        renderCartItems();
    }

    // ---------------------------------
    // Abertura/fechamento do carrinho
    // ---------------------------------
    function openCart() {
        const overlay = qs("#cart-overlay");
        const sidebar = qs("#cart-sidebar");
        if (!overlay || !sidebar) return;

        // Render antes de abrir para evitar piscadas
        try { renderCartItems(); } catch (err) { console.error("renderCartItems failed", err); }

        overlay.classList.add(overlayVisibleClass);
        sidebar.classList.add(sidebarOpenClass);

        // Atualiza ícones (caso conteúdo tenha mudado)
        if (window.lucide && typeof window.lucide.createIcons === "function") {
            window.lucide.createIcons();
        }
    }

    function closeCart() {
        const overlay = qs("#cart-overlay");
        const sidebar = qs("#cart-sidebar");
        if (!overlay || !sidebar) return;
        overlay.classList.remove(overlayVisibleClass);
        sidebar.classList.remove(sidebarOpenClass);
    }

    // ---------------------------------
    // Derivar dados do produto a partir do botão
    // ---------------------------------
    function deriveProductFromButton(btn) {
        if (!btn) return null;
            // ID e nome podem vir do próprio botão ou de um card ancestral
            const parentCard = btn.closest(".product-item, .product-card, [data-product-card]") || document;
            const id = btn.dataset.id || btn.getAttribute("data-id") || parentCard?.dataset?.id;
            const name = btn.dataset.name || btn.getAttribute("data-name") || parentCard?.dataset?.name || "Produto";
            // Tenta pegar imagem do dataset; cobre variações: data-image, data-image-src, data-imageurl
            let image =
                btn.dataset.image ||
                btn.getAttribute("data-image") ||
                btn.dataset.imageSrc ||
                btn.getAttribute("data-image-src") ||
                btn.dataset.imageurl ||
                btn.getAttribute("data-imageurl") ||
                parentCard?.dataset?.image ||
                parentCard?.dataset?.imageSrc ||
                parentCard?.dataset?.imageurl ||
                "";
            if (!image) {
                const card = parentCard !== document ? parentCard : btn.closest("li, .card, .item") || document;
                const imgEl = card.querySelector?.("img");
                if (imgEl && imgEl.src) image = imgEl.src;
            }
            return { id, name, image };
    }

    // ---------------------------------
    // Listeners (delegation) e inicialização
    // ---------------------------------
        function bindGlobalListeners() {
        const cartButton = qs("#shopping-bag-btn");
        const closeButton = qs("#close-cart-btn");
        const continueBtn = qs("#continue-shopping-btn");
        const overlay = qs("#cart-overlay");
        const sidebar = qs("#cart-sidebar");
        const itemsContainer = qs("#cart-items-container");

        // Abrir
        if (cartButton) {
            cartButton.addEventListener("click", (e) => {
                e.preventDefault();
                openCart();
            });
        }

        // Fechar (botões)
        if (closeButton) {
            closeButton.addEventListener("click", (e) => {
                e.preventDefault();
                closeCart();
            });
        }
        if (continueBtn) {
            continueBtn.addEventListener("click", (e) => {
                e.preventDefault();
                closeCart();
            });
        }

        // Fechar clicando fora do sidebar (no overlay)
        if (overlay) {
            overlay.addEventListener("click", (e) => {
                if (e.target === overlay) {
                    closeCart();
                }
            });
        }

        // Evita que cliques dentro do sidebar fechem o carrinho por engano
        if (sidebar) {
            sidebar.addEventListener("click", (e) => {
                e.stopPropagation();
            });
        }

        // Delegation: remover item (funciona mesmo após re-render)
        if (itemsContainer) {
            itemsContainer.addEventListener("click", (e) => {
                const btn = e.target.closest(".remove-btn");
                if (btn) {
                    e.preventDefault();
                    const id = btn.getAttribute("data-id");
                    removeFromCart(id);
                }
            });
        }

            // Delegation: adicionar ao carrinho (cobre botões adicionados dinamicamente)
            document.addEventListener("click", (e) => {
                const btn = e.target.closest(".add-to-cart, .add-to-cart-btn");
                if (!btn) return;
                e.preventDefault();
                const data = deriveProductFromButton(btn);
                if (!data || !data.id) return;
                addToCart(data.id, data.name, data.image);
                updateCartCount();
                // Re-render se o carrinho já estiver aberto
                if (isCartOpen()) renderCartItems();
                // Animação de voo até a sacola
                animateProductToCart(btn);
            });

        // Tecla ESC para fechar
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") closeCart();
        });
    }

    // Inicialização quando DOM estiver pronto
    document.addEventListener("DOMContentLoaded", () => {
        updateCartCount();
        renderCartItems();
        bindGlobalListeners();
    });

    // ---------------------------------
    // API pública opcional (para inline handlers)
    // ---------------------------------
    window.CMCart = {
        getCart,
        saveCart,
        addToCart,
        removeFromCart,
        renderCartItems,
        updateCartCount,
        openCart,
        closeCart,
    };
})();

    // ---------------------------------
    // Animação: voo do produto até o carrinho
    // ---------------------------------
    (function () {
        "use strict";
        const qs = (sel, root = document) => root.querySelector(sel);

        function getCenter(rect) {
            return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }

        window.isCartOpen = function isCartOpen() {
            const overlay = qs("#cart-overlay");
            const sidebar = qs("#cart-sidebar");
            return !!(overlay?.classList.contains("is-visible") && sidebar?.classList.contains("is-open"));
        };

        window.animateProductToCart = function animateProductToCart(sourceEl) {
            try {
                const imgEl = sourceEl.closest(".product-item, .product-card, [data-product-card]")?.querySelector("img") || sourceEl.querySelector?.("img");
                const bagBtn = qs("#shopping-bag-btn");
                if (!imgEl || !bagBtn) return;

                const imgRect = imgEl.getBoundingClientRect();
                const bagRect = bagBtn.getBoundingClientRect();
                const start = getCenter(imgRect);
                const end = getCenter(bagRect);

                // Elemento voador
                const flyer = document.createElement("img");
                flyer.src = imgEl.src;
                flyer.alt = imgEl.alt || "";
                flyer.className = "flying-product";
                const size = 60; // px (mantém consistência com CSS)
                flyer.style.width = size + "px";
                flyer.style.height = size + "px";
                flyer.style.left = start.x - size / 2 + "px";
                flyer.style.top = start.y - size / 2 + "px";
                flyer.style.position = "fixed";
                flyer.style.zIndex = "9999";
                flyer.style.transition = "all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)";

                document.body.appendChild(flyer);

                // Próximo frame: mover até a sacola
                requestAnimationFrame(() => {
                    flyer.style.left = end.x - size / 2 + "px";
                    flyer.style.top = end.y - size / 2 + "px";
                    flyer.classList.add("animate");
                });

                // Remover ao fim e pulsar sacola
                setTimeout(() => {
                    flyer.remove();
                    bagBtn.classList.add("cart-pulse");
                    setTimeout(() => bagBtn.classList.remove("cart-pulse"), 600);
                }, 850);
            } catch (err) {
                console.error("animateProductToCart error", err);
            }
        };
    })();

// =============================
// CARRINHO COM LOCALSTORAGE
// =============================

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {
    const cart = getCart();
    const countSpan = document.getElementById("cart-count");
    if (countSpan) {
        const total = cart.reduce((acc, item) => acc + item.quantity, 0);
        countSpan.textContent = total > 0 ? total : "";
        countSpan.classList.toggle("visible", total > 0);
    }
}

function addToCart(productId, productName) {
    let cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id: productId, name: productName, quantity: 1 });
    }
    saveCart(cart);
    updateCartCount();
}

function renderCartItems() {
    const container = document.getElementById("cart-items-container");
    const emptyMessage = document.getElementById("empty-cart-message");
    const cart = getCart();
    container.innerHTML = "";
    if (cart.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }
    emptyMessage.style.display = "none";

    cart.forEach(item => {
        const div = document.createElement("div");
        div.className = "beach-cart-item";
        div.innerHTML = `
            <div class="product-image-container">
                <div class="product-image">👙</div>
                <div class="quantity-badge">${item.quantity}</div>
            </div>
            <div class="product-details">
                <div class="product-name">${item.name}</div>
            </div>
            <div class="product-controls">
                <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
    if (typeof lucide !== "undefined") lucide.createIcons();
}

function removeFromCart(productId) {
    let cart = getCart().filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCount();
    renderCartItems();
}

// =============================
// ABRIR E FECHAR O CARRINHO
// =============================

document.addEventListener("DOMContentLoaded", () => {
    const cartButton = document.getElementById("shopping-bag-btn");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartSidebar = document.getElementById("cart-sidebar");
    const closeButton = document.getElementById("close-cart-btn");
    const continueBtn = document.getElementById("continue-shopping-btn");

    if (cartButton && cartOverlay && cartSidebar) {
        cartButton.addEventListener("click", () => {
            renderCartItems();
            cartOverlay.classList.add("is-visible");
            cartSidebar.classList.add("is-open");
        });
    }

    if (closeButton) {
        closeButton.addEventListener("click", () => {
            cartOverlay.classList.remove("is-visible");
            cartSidebar.classList.remove("is-open");
        });
    }

    if (continueBtn) {
        continueBtn.addEventListener("click", () => {
            cartOverlay.classList.remove("is-visible");
            cartSidebar.classList.remove("is-open");
        });
    }

    if (cartOverlay) {
        cartOverlay.addEventListener("click", (e) => {
            if (e.target === cartOverlay) {
                cartOverlay.classList.remove("is-visible");
                cartSidebar.classList.remove("is-open");
            }
        });
    }

    // Adicionar eventos aos botões "Adicionar ao Carrinho"
    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const name = btn.dataset.name;
            addToCart(id, name);
        });
    });

    updateCartCount();
});
/* START-OLD
document.addEventListener('DOMContentLoaded', () => {
    // Sistema de debug condicional - apenas em desenvolvimento
    const DEBUG = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const log = DEBUG ? console.log.bind(console) : () => {};
    
    log('🚀 Script carregado em modo debug');

    // --- State ---
    let cart = [];
    const WHATSAPP_NUMBER = '5581996992616'; // Replace with the target WhatsApp number

    // --- DOM Elements ---
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const header = document.getElementById('main-header');
    const shoppingBagBtn = document.getElementById('shopping-bag-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
        const CART_STORAGE_KEY = 'coraismaritimus_cart';
        function loadCartFromStorage() {
            try {
                const stored = sessionStorage.getItem(CART_STORAGE_KEY);
                if (stored) {
                    cart = JSON.parse(stored);
                }
            } catch (e) {
                cart = [];
            }
        }
        function saveCartToStorage() {
            try {
                sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
            } catch (e) {}
        }
        loadCartFromStorage();
    const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');

    // Botões do carrinho nas seções
    const shoppingBagBtnLancamentos = document.getElementById('shopping-bag-btn-lancamentos');
    const shoppingBagBtnBiquinis = document.getElementById('shopping-bag-btn-biquinis');
    const shoppingBagBtnMaios = document.getElementById('shopping-bag-btn-maios');
    const shoppingBagBtnVestidos = document.getElementById('shopping-bag-btn-vestidos');

    log('📱 Elementos DOM encontrados:', {
        menuToggle: !!menuToggle,
        mobileMenu: !!mobileMenu,
        header: !!header,
        shoppingBagBtn: !!shoppingBagBtn,
        shoppingBagBtnLancamentos: !!shoppingBagBtnLancamentos,
        shoppingBagBtnBiquinis: !!shoppingBagBtnBiquinis,
        shoppingBagBtnMaios: !!shoppingBagBtnMaios,
        shoppingBagBtnVestidos: !!shoppingBagBtnVestidos
    });

    // Debug: Forçar visibilidade dos botões - VERSÃO MELHORADA
    const debugCartButtons = () => {
        const buttonIds = [
            'shopping-bag-btn-lancamentos',
            'shopping-bag-btn-biquinis', 
            'shopping-bag-btn-maios',
            'shopping-bag-btn-vestidos'
        ];
        
        const buttons = [
            shoppingBagBtnLancamentos, 
            shoppingBagBtnBiquinis, 
            shoppingBagBtnMaios, 
            shoppingBagBtnVestidos
        ];
        
        log('🔍 Debug dos botões do carrinho:');
        
        buttons.forEach((btn, index) => {
            const id = buttonIds[index];
            
            if (btn) {
                // Forçar visibilidade com múltiplas abordagens
                btn.style.display = 'inline-flex';
                btn.style.visibility = 'visible';
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
                
                // Verificar se o ícone Lucide está presente
                const icon = btn.querySelector('[data-lucide]');
                const cartCount = btn.querySelector('.cart-count');
                
                log(`✅ Botão "${id}":`, {
                    exists: true,
                    visible: btn.offsetParent !== null,
                    display: window.getComputedStyle(btn).display,
                    opacity: window.getComputedStyle(btn).opacity,
                    hasIcon: !!icon,
                    iconType: icon ? icon.getAttribute('data-lucide') : 'N/A',
                    hasCounter: !!cartCount,
                    position: btn.getBoundingClientRect()
                });
            } else {
                // Tentar buscar novamente no DOM
                const btnElement = document.getElementById(id);
                if (btnElement) {
                    log(`⚠️ Botão "${id}" encontrado no DOM mas não na variável`);
                } else {
                    log(`❌ Botão "${id}" NÃO EXISTE no DOM`);
                }
            }
        });
    };

    // =============================
    // CARRINHO COM LOCALSTORAGE
    // =============================

    function getCart() {
        return JSON.parse(localStorage.getItem("cart")) || [];
    }

    function saveCart(cart) {
        localStorage.setItem("cart", JSON.stringify(cart));
    }

    function updateCartCount() {
        const cart = getCart();
        const countSpan = document.getElementById("cart-count");
        if (countSpan) {
            const total = cart.reduce((acc, item) => acc + item.quantity, 0);
            countSpan.textContent = total > 0 ? total : "";
            countSpan.classList.toggle("visible", total > 0);
        }
    }

    function addToCart(productId, productName) {
        let cart = getCart();
        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ id: productId, name: productName, quantity: 1 });
        }
        saveCart(cart);
        updateCartCount();
    }

    function renderCartItems() {
        const container = document.getElementById("cart-items-container");
        const emptyMessage = document.getElementById("empty-cart-message");
        const cart = getCart();
        container.innerHTML = "";
        if (cart.length === 0) {
            if (emptyMessage) emptyMessage.style.display = "block";
            return;
        }
        if (emptyMessage) emptyMessage.style.display = "none";

        cart.forEach(item => {
            const div = document.createElement("div");
            div.className = "beach-cart-item";
            div.innerHTML = `
                <div class="product-image-container">
                    <div class="product-image">👙</div>
                    <div class="quantity-badge">${item.quantity}</div>
                </div>
                <div class="product-details">
                    <div class="product-name">${item.name}</div>
                </div>
                <div class="product-controls">
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')">
                        <i data-lucide="trash-2"></i>
                    </button>
                </div>
            `;
            container.appendChild(div);
        });
        if (typeof lucide !== "undefined") lucide.createIcons();
    }

    function removeFromCart(productId) {
        let cart = getCart().filter(item => item.id !== productId);
        saveCart(cart);
        updateCartCount();
        renderCartItems();
    }

    // =============================
    // ABRIR E FECHAR O CARRINHO
    // =============================

    document.addEventListener("DOMContentLoaded", () => {
        const cartButton = document.getElementById("shopping-bag-btn");
        const cartOverlay = document.getElementById("cart-overlay");
        const cartSidebar = document.getElementById("cart-sidebar");
        const closeButton = document.getElementById("close-cart-btn");
        const continueBtn = document.getElementById("continue-shopping-btn");

        if (cartButton && cartOverlay && cartSidebar) {
            cartButton.addEventListener("click", () => {
                renderCartItems();
                cartOverlay.classList.add("is-visible");
                cartSidebar.classList.add("is-open");
            });
        }

        if (closeButton) {
            closeButton.addEventListener("click", () => {
                cartOverlay.classList.remove("is-visible");
                cartSidebar.classList.remove("is-open");
            });
        }

        if (continueBtn) {
            continueBtn.addEventListener("click", () => {
                cartOverlay.classList.remove("is-visible");
                cartSidebar.classList.remove("is-open");
            });
        }

        if (cartOverlay) {
            cartOverlay.addEventListener("click", (e) => {
                if (e.target === cartOverlay) {
                    cartOverlay.classList.remove("is-visible");
                    cartSidebar.classList.remove("is-open");
                }
            });
        }

        document.querySelectorAll(".add-to-cart").forEach(btn => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.id;
                const name = btn.dataset.name;
                addToCart(id, name);
            });
        });

        updateCartCount();
    });
                    cartOverlay.classList.add("is-visible");
                    cartSidebar.classList.add("is-open");
                });
            }

            if (closeButton) {
                closeButton.addEventListener("click", () => {
                    cartOverlay.classList.remove("is-visible");
                    cartSidebar.classList.remove("is-open");
                });
            }

            if (continueBtn) {
                continueBtn.addEventListener("click", () => {
                    cartOverlay.classList.remove("is-visible");
                    cartSidebar.classList.remove("is-open");
                });
            }

            if (cartOverlay) {
                cartOverlay.addEventListener("click", (e) => {
                    if (e.target === cartOverlay) {
                        cartOverlay.classList.remove("is-visible");
                        cartSidebar.classList.remove("is-open");
                    }
                });
            }

            // Adicionar eventos aos botões "Adicionar ao Carrinho"
            document.querySelectorAll(".add-to-cart").forEach(btn => {
                btn.addEventListener("click", () => {
                    const id = btn.dataset.id;
                    const name = btn.dataset.name;
                    addToCart(id, name);
                });
            });

            updateCartCount();
        });
        toggleCart();
    };

    const updateCartUI = () => {
        if (!cartCountEl || !cartItemsContainer) return;

        log('Atualizando carrinho:', cart);

        // Update cart count badge - header principal
        if (cart.length > 0) {
            cartCountEl.textContent = cart.length.toString();
            cartCountEl.classList.add('visible');
            // Adicionar indicador visual que há funcionalidade especial
            shoppingBagBtn?.classList.add('has-items');
        } else {
            cartCountEl.classList.remove('visible');
            saveCartToStorage();
            // Remover indicador visual
            shoppingBagBtn?.classList.remove('has-items');
        }

        // Atualizar contadores nas seções
        const sectionCartCounts = [
            document.getElementById('cart-count-lancamentos'),
            document.getElementById('cart-count-biquinis'),
            document.getElementById('cart-count-maios'),
            document.getElementById('cart-count-vestidos')
        ];

        sectionCartCounts.forEach(countEl => {
            if (countEl) {
                if (cart.length > 0) {
                    countEl.textContent = cart.length.toString();
                    countEl.classList.add('visible');
                } else {
                    countEl.classList.remove('visible');
                }
            }
        });

        // Update cart item count in header
        const cartItemCount = document.getElementById('cart-item-count');
        if (cartItemCount) {
            cartItemCount.textContent = `${cart.length} ${cart.length === 1 ? 'item' : 'itens'}`;
        }

        // Update cart items
        cartItemsContainer.innerHTML = '';
        const emptyMessage = document.getElementById('empty-cart-message');
        const totalSection = document.getElementById('cart-total-section');
        
        if (cart.length === 0) {
            if (emptyMessage) {
                emptyMessage.style.display = 'block';
            }
            if (totalSection) {
                totalSection.style.display = 'none';
            }
        } else {
            if (emptyMessage) {
                emptyMessage.style.display = 'none';
            }
            if (totalSection) {
                totalSection.style.display = 'block';
            }
            
            let total = 0;
            cart.forEach((item, index) => {
                log('Criando item do carrinho:', item);
                const itemEl = document.createElement('div');
                itemEl.className = 'beach-cart-item';
                itemEl.style.animationDelay = `${index * 0.1}s`;
                
                // Generate a mock emoji for the product
                const productEmoji = item.name.toLowerCase().includes('biquini') || item.name.toLowerCase().includes('bikini') ? '👙' : 
                                   item.name.toLowerCase().includes('maio') ? '🩱' : 
                                   item.name.toLowerCase().includes('vestido') ? '👗' : '🏖️';
                
                // Check if item has valid image source
                const hasValidImage = item.imageSrc && item.imageSrc.trim() !== '';
                
                itemEl.innerHTML = `
                    <div class="product-image-container">
                        <div class="product-image">
                            ${hasValidImage ? `<img src="${item.imageSrc}" alt="${item.name}">` : `<span style="font-size: 2.5rem;">${productEmoji}</span>`}
                        </div>
                        <div class="quantity-badge">1</div>
                    </div>
                    <div class="product-details">
                        <div class="product-name">${item.name}</div>
                    </div>
                    <div class="product-controls">
                        <button class="remove-from-cart-btn remove-btn" data-id="${item.id}">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                        <div class="quantity-controls">
                            <button class="quantity-btn minus-btn" data-id="${item.id}">
                                <i data-lucide="minus" class="w-3 h-3" style="color: #14b8a6;"></i>
                            </button>
                            <span class="quantity-display">1</span>
                            <button class="quantity-btn plus-btn" data-id="${item.id}">
                                <i data-lucide="plus" class="w-3 h-3" style="color: #14b8a6;"></i>
                            </button>
                        </div>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });

            // Update totals (using placeholder values since no prices)
            const subtotalEl = document.getElementById('cart-subtotal');
            const totalEl = document.getElementById('cart-total');
            if (subtotalEl && totalEl) {
                subtotalEl.textContent = 'Consultar';
                totalEl.textContent = 'Consultar';
            }
        }

        // Re-initialize icons and event listeners for new elements
        lucide.createIcons();
        addRemoveEventListeners();
        addQuantityEventListeners();
    };    const addToCart = (product) => {
        // Check if product is already in cart to avoid duplicates
        if (!cart.some(item => item.id === product.id)) {
            cart.push(product);
            updateCartUI();
        } else {
            log("Produto já está no carrinho.");
        }
    };

    // Função para animar produto voando para o carrinho
    const animateProductToCart = (productImage, callback) => {
        // Obter posições
        const imageRect = productImage.getBoundingClientRect();
        const cartIcon = document.getElementById('shopping-bag-btn');
        
        if (!cartIcon) {
            if (callback) callback();
            return;
        }
        
            saveCartToStorage();
        const cartRect = cartIcon.getBoundingClientRect();

        // Adicionar efeito na imagem original
        productImage.classList.add('flying-effect');

            saveCartToStorage();
        // Criar elemento de animação
        const flyingProduct = document.createElement('div');
        flyingProduct.className = 'flying-product';
        // Atualizar UI do carrinho ao carregar a página (caso haja itens salvos)
        updateCartUI();
        
        // Clonar a imagem
        const clonedImage = productImage.cloneNode();
        clonedImage.style.width = '100%';
        clonedImage.style.height = '100%';
        clonedImage.style.objectFit = 'cover';
        clonedImage.style.borderRadius = '8px';
        flyingProduct.appendChild(clonedImage);

        // Posicionar no local da imagem original
        flyingProduct.style.left = imageRect.left + 'px';
        flyingProduct.style.top = imageRect.top + 'px';

        // Adicionar ao DOM
        document.body.appendChild(flyingProduct);

        // Forçar reflow para garantir que o elemento está renderizado
        flyingProduct.offsetHeight;

        // Animar para a posição do carrinho
        setTimeout(() => {
            flyingProduct.style.left = (cartRect.left + cartRect.width / 2 - 30) + 'px';
            flyingProduct.style.top = (cartRect.top + cartRect.height / 2 - 30) + 'px';
            flyingProduct.classList.add('animate');

            // Adicionar efeito de pulsação no ícone do carrinho
            cartIcon.classList.add('cart-pulse');

            // Limpar após a animação
            setTimeout(() => {
                if (document.body.contains(flyingProduct)) {
                    document.body.removeChild(flyingProduct);
                }
                cartIcon.classList.remove('cart-pulse');
                productImage.classList.remove('flying-effect');
                if (callback) callback();
            }, 800);
        }, 50);
    };
    
    const removeFromCart = (productId) => {
        cart = cart.filter(item => item.id !== productId);
        updateCartUI();
    };

    const addRemoveEventListeners = () => {
        document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const target = e.currentTarget;
                const productId = target.dataset.id;
                if (productId) {
                    removeFromCart(productId);
                }
            });
        });
    }

    const addQuantityEventListeners = () => {
        // Plus buttons
        document.querySelectorAll('.plus-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(button.dataset.id);
                const quantityDisplay = button.parentElement.querySelector('.quantity-display');
                const badge = button.closest('.beach-cart-item').querySelector('.quantity-badge');
                let currentQuantity = parseInt(quantityDisplay.textContent);
                currentQuantity++;
                quantityDisplay.textContent = currentQuantity;
                badge.textContent = currentQuantity;
            });
        });

        // Minus buttons
        document.querySelectorAll('.minus-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const productId = parseInt(button.dataset.id);
                const quantityDisplay = button.parentElement.querySelector('.quantity-display');
                const badge = button.closest('.beach-cart-item').querySelector('.quantity-badge');
                let currentQuantity = parseInt(quantityDisplay.textContent);
                if (currentQuantity > 1) {
                    currentQuantity--;
                    quantityDisplay.textContent = currentQuantity;
                    badge.textContent = currentQuantity;
                }
            });
        });
    };

    // =============================
    // ABRIR E FECHAR O CARRINHO
    // =============================

    document.addEventListener("DOMContentLoaded", () => {
        const cartButton = document.getElementById("shopping-bag-btn");
        const cartOverlay = document.getElementById("cart-overlay");
        const cartSidebar = document.getElementById("cart-sidebar");
        const closeButton = document.getElementById("close-cart-btn");
        const continueBtn = document.getElementById("continue-shopping-btn");

        // Abre o carrinho
        if (cartButton && cartOverlay && cartSidebar) {
            cartButton.addEventListener("click", () => {
                renderCartItems(); // mostra os produtos salvos
                cartOverlay.classList.add("is-visible");
                cartSidebar.classList.add("is-open");
            });
        }

        // Fecha com o X
        if (closeButton) {
            closeButton.addEventListener("click", () => {
                cartOverlay.classList.remove("is-visible");
                cartSidebar.classList.remove("is-open");
            });
        }

        // Fecha com "Continuar Comprando"
        if (continueBtn) {
            continueBtn.addEventListener("click", () => {
                cartOverlay.classList.remove("is-visible");
                cartSidebar.classList.remove("is-open");
            });
        }

        // Fecha clicando fora (no fundo escuro)
        if (cartOverlay) {
            cartOverlay.addEventListener("click", (e) => {
                if (e.target === cartOverlay) {
                    cartOverlay.classList.remove("is-visible");
                    cartSidebar.classList.remove("is-open");
                }
            });
        }
    });

    // Carousel Logic
    function setupCarousel(carouselId, prevBtnClass, nextBtnClass) {
        const carousel = document.getElementById(carouselId);
        const prevBtn = document.querySelector(prevBtnClass);
        const nextBtn = document.querySelector(nextBtnClass);
        
        if (!carousel || !prevBtn || !nextBtn) return;

        const scrollStep = () => {
            const item = carousel.querySelector('.carousel-item');
            return item ? item.offsetWidth : 300;
        }

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: scrollStep(), behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({ left: -scrollStep(), behavior: 'smooth' });
        });
    }

    setupCarousel('carousel-1', '.carousel-prev-1', '.carousel-next-1');
    setupCarousel('carousel-biquinis', '.carousel-prev-biquinis', '.carousel-next-biquinis');
    setupCarousel('carousel-maios', '.carousel-prev-maios', '.carousel-next-maios');
    setupCarousel('carousel-vestidos', '.carousel-prev-vestidos', '.carousel-next-vestidos');
    setupCarousel('carousel-infantil', '.carousel-prev-infantil', '.carousel-next-infantil');

    // Enhanced Carousel Features for Mobile - Simple indicators
    function setupCarouselIndicators() {
        const carousels = document.querySelectorAll('.carousel');
        
        carousels.forEach((carousel, carouselIndex) => {
            const items = carousel.querySelectorAll('.carousel-item');
            if (items.length === 0) return;
            
            // Calculate number of pages (2 items per page on mobile)
            const itemsPerPage = 2;
            const numPages = Math.ceil(items.length / itemsPerPage);
            
            // Only show indicators if there are multiple pages
            if (numPages <= 1) return;
            
            // Create indicators container
            const indicatorsContainer = document.createElement('div');
            indicatorsContainer.className = 'carousel-indicators flex sm:hidden'; // Show only on mobile
            indicatorsContainer.id = `carousel-indicators-${carouselIndex}`;
            
            // Create exactly the number of pages as indicators (max 5 for UX)
            const maxIndicators = Math.min(numPages, 5);
            
            // Create indicators
            for (let i = 0; i < maxIndicators; i++) {
                const indicator = document.createElement('div');
                indicator.className = 'carousel-indicator';
                if (i === 0) indicator.classList.add('active');
                
                indicator.addEventListener('click', () => {
                    const containerWidth = carousel.offsetWidth;
                    const itemWidth = containerWidth / 2;
                    const scrollTarget = i * (itemWidth * 2);
                    carousel.scrollTo({ left: scrollTarget, behavior: 'smooth' });
                });
                
                indicatorsContainer.appendChild(indicator);
            }
            
            // Insert indicators after carousel's parent section
            const carouselSection = carousel.closest('section');
            if (carouselSection) {
                const existingIndicators = carouselSection.querySelector(`#carousel-indicators-${carouselIndex}`);
                if (!existingIndicators) {
                    carouselSection.appendChild(indicatorsContainer);
                }
            }
            
            // Update active indicator on scroll
            carousel.addEventListener('scroll', () => {
                const containerWidth = carousel.offsetWidth;
                const itemWidth = containerWidth / 2;
                const scrollLeft = carousel.scrollLeft;
                const pageWidth = itemWidth * 2;
                const currentPage = Math.min(Math.round(scrollLeft / pageWidth), maxIndicators - 1);
                
                indicatorsContainer.querySelectorAll('.carousel-indicator').forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === currentPage);
                });
            });
        });
    }

    // Smooth scroll to sections
    function setupSmoothScrolling() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                // Add click effect
                button.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    button.style.transform = '';
                }, 150);
                
                // Smooth scroll to next section after animation
                setTimeout(() => {
                    const currentSection = button.closest('section');
                    const nextSection = currentSection?.nextElementSibling;
                    
                    if (nextSection && nextSection.tagName === 'SECTION') {
                        nextSection.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'start' 
                        });
                    }
                }, 600);
            });
        });
    }

    // Initialize enhanced features
    if (window.innerWidth <= 768) {
        setupCarouselIndicators();
    }
    setupSmoothScrolling();
    
    // Update carousel behavior on resize
    window.addEventListener('resize', () => {
        // Remove existing indicators (all of them)
        document.querySelectorAll('[id^="carousel-indicators-"]').forEach(indicators => {
            indicators.remove();
        });
        
        // Re-setup for mobile if needed
        if (window.innerWidth <= 768) {
            setTimeout(() => {
                setupCarouselIndicators();
            }, 100); // Small delay to ensure layout is updated
        }
    });

    // Scroll Animation Logic
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { 
        threshold: 0.1
    });

    const elementsToAnimate = document.querySelectorAll('.fade-in-up:not(.carousel-item)');
    elementsToAnimate.forEach(el => observer.observe(el));
    
    // Header Scroll Logic
    if (header && mobileMenu) {
        window.addEventListener('scroll', () => {
            // Fecha o menu mobile quando o usuário rola a página
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                // Remove animação do hamburger ao fechar menu
                if (menuToggle) {
                    menuToggle.classList.remove('active');
                }
            }
            
            // Adiciona/remove classe scrolled baseado na posição do scroll
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Product Interaction Logic - Aplicar para todos os carrosséis
    const productCarousels = ['#carousel-1', '#carousel-biquinis', '#carousel-maios', '#carousel-vestidos', '#carousel-infantil'];
    
    productCarousels.forEach(carouselId => {
        document.querySelectorAll(`${carouselId} .product-item`).forEach(item => {
            const button = item.querySelector('.add-to-cart-btn');
            const productData = item.dataset;

            item.addEventListener('click', (e) => {
                const target = e.target;
                // Only show button if the click is not on the button itself
                if (target.closest('.add-to-cart-btn')) return;

                // Remove selection from all other products
                document.querySelectorAll('.product-item.is-selected').forEach(selectedItem => {
                    if (selectedItem !== item) {
                        selectedItem.classList.remove('is-selected');
                    }
                });
                document.querySelectorAll('.add-to-cart-btn.is-visible').forEach(visibleBtn => {
                    if (visibleBtn !== button) visibleBtn.classList.remove('is-visible');
                });

                // Toggle selection on current product
                if (button) {
                    const isCurrentlyVisible = button.classList.contains('is-visible');
                    button.classList.toggle('is-visible');
                    item.classList.toggle('is-selected', !isCurrentlyVisible);
                }
            });

            if (button && (button.dataset.id || productData.id) && (button.dataset.name || productData.name)) {
                button.addEventListener('click', (e) => {
                    e.stopPropagation();
                    
                    const product = {
                        id: button.dataset.id || productData.id,
                        name: button.dataset.name || productData.name,
                        imageSrc: item.querySelector('.product-image')?.src || item.querySelector('img')?.src
                    };

                    log('Produto adicionado:', product); // Debug
                    
                    // Adicionar produto com animação ao carrinho
                    const productImage = item.querySelector('.product-image') || item.querySelector('img');
                    
                    if (productImage) {
                        // Adicionar efeito visual imediato no botão
                        button.classList.add('success-feedback');
                        button.textContent = 'Adicionando...';
                        
                        // Animar produto voando para o carrinho
                        animateProductToCart(productImage, () => {
                            // Callback executado após a animação
                            addToCart(product);
                            button.textContent = '✓ Adicionado!';
                            
                            // Carrinho não abre automaticamente - usuário deve clicar na sacola
                        });
                    } else {
                        // Fallback se não encontrar imagem
                        addToCart(product);
                        button.textContent = '✓ Adicionado!';
                        
                        // Carrinho não abre automaticamente
                    }

                    setTimeout(() => {
                        button.classList.remove('success-feedback');
                        button.classList.remove('is-visible');
                        item.classList.remove('is-selected');
                        setTimeout(() => {
                            button.textContent = 'adicionar ao carrinho';
                        }, 300);
                    }, 2000);
                });
            }
        });
    });

    // Product Interaction Logic - Páginas específicas sem carrossel (grid)
    const wireStandaloneGrid = () => {
        const gridButtons = document.querySelectorAll('.product-card .add-to-cart');
        if (gridButtons.length === 0) return; // Nada a fazer se não houver grid

        log(`🧩 Encontrados ${gridButtons.length} botões de grid (.product-card .add-to-cart)`);

        gridButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const card = button.closest('.product-card');
                const nameFromCard = card?.querySelector('.product-name')?.textContent?.trim();
                const imageEl = card?.querySelector('.product-image') || card?.querySelector('img');

                const product = {
                    id: button.dataset.id || card?.dataset.id || nameFromCard || 'produto',
                    name: button.dataset.name || nameFromCard || 'Produto',
                    imageSrc: imageEl?.src
                };

                log('🛒 Adicionando (grid):', product);

                const originalText = button.textContent;
                button.classList.add('success-feedback');
                button.textContent = 'Adicionando...';

                if (imageEl) {
                    animateProductToCart(imageEl, () => {
                        addToCart(product);
                        button.textContent = '✓ Adicionado!';
                        setTimeout(() => {
                            button.classList.remove('success-feedback');
                            button.textContent = originalText;
                        }, 1500);
                    });
                } else {
                    addToCart(product);
                    button.textContent = '✓ Adicionado!';
                    setTimeout(() => {
                        button.classList.remove('success-feedback');
                        button.textContent = originalText;
                    }, 1500);
                }
            });
        });
    };

    // Ativar grid handlers em páginas específicas
    wireStandaloneGrid();

    // Cart Sidebar Listeners - Funcionalidade aprimorada para navegação
    let cartPressTimer = null;
    let isLongPress = false;
    
    // Função para aplicar listeners a um botão do carrinho
    const addCartButtonListeners = (button) => {
        if (!button) return;
        
        button.addEventListener('mousedown', (e) => {
            isLongPress = false;
            cartPressTimer = setTimeout(() => {
                isLongPress = true;
                button.style.transform = 'scale(0.95)';
                toggleCart();
            }, 500);
        });
        
        button.addEventListener('mouseup', () => {
            clearTimeout(cartPressTimer);
            button.style.transform = '';
        });
        
        button.addEventListener('mouseleave', () => {
            clearTimeout(cartPressTimer);
            button.style.transform = '';
        });
        
        button.addEventListener('click', (e) => {
            e.preventDefault();
            if (!isLongPress) {
                navigateToCartSections();
            }
        });

        // Touch events para dispositivos móveis
        button.addEventListener('touchstart', (e) => {
            isLongPress = false;
            cartPressTimer = setTimeout(() => {
                isLongPress = true;
                button.style.transform = 'scale(0.95)';
                toggleCart();
            }, 500);
        });
        
        button.addEventListener('touchend', (e) => {
            clearTimeout(cartPressTimer);
            button.style.transform = '';
            if (!isLongPress) {
                navigateToCartSections();
            }
        });
    };

    // Aplicar listeners a todos os botões do carrinho
    addCartButtonListeners(shoppingBagBtn);
    addCartButtonListeners(shoppingBagBtnLancamentos);
    addCartButtonListeners(shoppingBagBtnBiquinis);
    addCartButtonListeners(shoppingBagBtnMaios);
    addCartButtonListeners(shoppingBagBtnVestidos);
    
    closeCartBtn?.addEventListener('click', toggleCart);
    cartOverlay?.addEventListener('click', toggleCart);
    
    // Botão "Continuar Comprando"
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');
    continueShoppingBtn?.addEventListener('click', toggleCart);

    // ========================================
    // SISTEMA DE RESPONSIVIDADE COMPLETO
    // ========================================

    // --- Detecção de Dispositivo ---
    
    const ResponsiveSystem = {
        // Detectar tipo de dispositivo baseado na largura da tela
        getDeviceType() {
            const width = window.innerWidth;
            if (width <= 480) return 'mobile-small';
            if (width <= 767) return 'mobile';
            if (width <= 1023) return 'tablet';
            if (width <= 1199) return 'desktop';
            return 'desktop-large';
        },

        // Detectar se é dispositivo móvel via User Agent
        isMobile() {
            return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        },

        // Detectar suporte a touch
        isTouchDevice() {
            return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        },

        // Obter informações detalhadas do dispositivo
        getDeviceInfo() {
            return {
                type: this.getDeviceType(),
                isMobile: this.isMobile(),
                isTouch: this.isTouchDevice(),
                width: window.innerWidth,
                height: window.innerHeight,
                orientation: window.innerWidth > window.innerHeight ? 'landscape' : 'portrait',
                pixelRatio: window.devicePixelRatio || 1
            };
        }, 

        // Atualizar layout baseado no dispositivo
        updateLayoutBasedOnDevice() {
            const deviceInfo = this.getDeviceInfo();
            const body = document.body;
            
            // Remover classes anteriores
            body.classList.remove('device-mobile-small', 'device-mobile', 'device-tablet', 'device-desktop', 'device-desktop-large');
            body.classList.remove('is-touch', 'is-mobile', 'orientation-landscape', 'orientation-portrait');
            
            // Adicionar classes baseadas no dispositivo atual
            body.classList.add(`device-${deviceInfo.type}`);
            
            if (deviceInfo.isTouch) body.classList.add('is-touch');
            if (deviceInfo.isMobile) body.classList.add('is-mobile');
            body.classList.add(`orientation-${deviceInfo.orientation}`);

            // Ajustes específicos por dispositivo
            this.applyDeviceSpecificAdjustments(deviceInfo);
        },

        // Aplicar ajustes específicos baseados no dispositivo
        applyDeviceSpecificAdjustments(deviceInfo) {
            const { type, width, height, isTouch } = deviceInfo;
            
            // Ajustar altura do header para dispositivos móveis
            const header = document.getElementById('main-header');
            if (header) {
                if (type.includes('mobile')) {
                    header.style.minHeight = '60px';
                } else {
                    header.style.minHeight = '80px';
                }
            }

            // Ajustar carrossel para touch devices
            const carousels = document.querySelectorAll('.carousel');
            carousels.forEach(carousel => {
                if (isTouch) {
                    carousel.style.scrollBehavior = 'smooth';
                    carousel.style.webkitOverflowScrolling = 'touch';
                }
            });

            // Ajustar grid de produtos baseado na largura
            const productGrids = document.querySelectorAll('#carousel-1, #carousel-2');
            productGrids.forEach(grid => {
                if (type === 'mobile-small') {
                    grid.style.gridTemplateColumns = '1fr';
                } else if (type === 'mobile') {
                    grid.style.gridTemplateColumns = 'repeat(2, 1fr)';
                } else if (type === 'tablet') {
                    grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
                } else {
                    grid.style.gridTemplateColumns = 'repeat(4, 1fr)';
                }
            });

            // Ajustar botões para dispositivos touch
            if (isTouch) {
                const buttons = document.querySelectorAll('button, .add-to-cart-btn');
                buttons.forEach(btn => {
                    if (!btn.classList.contains('touch-target')) {
                        btn.classList.add('touch-target');
                    }
                });
            }
        },

        // Otimizações de performance para dispositivos móveis
        optimizeForMobile() {
            const deviceInfo = this.getDeviceInfo();
            
            if (deviceInfo.type.includes('mobile')) {
                // Reduzir qualidade de animações em mobile
                const style = document.createElement('style');
                style.textContent = `
                    .fade-in-up { transition-duration: 0.3s !important; }
                    .hover\\:scale-105 { transition: none !important; }
                    .group-hover\\:scale-105 { transition-duration: 0.2s !important; }
                `;
                document.head.appendChild(style);
                
                // Lazy loading mais agressivo em mobile
                const images = document.querySelectorAll('img:not([loading])');
                images.forEach(img => {
                    img.setAttribute('loading', 'lazy');
                });
            }
        },

        // Detectar mudança de orientação
        handleOrientationChange() {
            setTimeout(() => {
                this.updateLayoutBasedOnDevice();
                
                // Fechar menu mobile se estiver aberto
                const mobileMenu = document.getElementById('mobile-menu');
                const menuToggle = document.getElementById('menu-toggle');
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                    // Remove animação do hamburger ao fechar menu
                    if (menuToggle) {
                        menuToggle.classList.remove('active');
                    }
                }
            }, 100);
        },

        // Inicializar sistema responsivo
        init() {
            // Configuração inicial
            this.updateLayoutBasedOnDevice();
            this.optimizeForMobile();
            
            // Event listeners
            window.addEventListener('resize', debounce(() => {
                this.updateLayoutBasedOnDevice();
            }, 250));
            
            window.addEventListener('orientationchange', () => {
                this.handleOrientationChange();
            });
            
            // Detectar mudanças de zoom
            window.addEventListener('resize', debounce(() => {
                const deviceInfo = this.getDeviceInfo();
                if (deviceInfo.width !== window.innerWidth || deviceInfo.height !== window.innerHeight) {
                    this.updateLayoutBasedOnDevice();
                }
            }, 100));
            
            // Sistema inicializado
            log('🎨 Sistema de Responsividade Ativo');
        }
    };

    // Função utilitária de debounce para otimizar performance
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Função de utilidade para desenvolvedores
    window.getDeviceInfo = () => ResponsiveSystem.getDeviceInfo();

    // Inicializar sistema responsivo
    ResponsiveSystem.init();

    // ========================================
    // SMOOTH SCROLLING FOR ANCHOR LINKS
    // ========================================
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // Skip empty anchors
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // FIM DO SISTEMA DE RESPONSIVIDADE
    // ========================================

    // GARANTIA FINAL: Verificar e corrigir botões do carrinho após completo carregamento
    const ensureCartButtonsVisible = () => {
        const cartButtons = [
            document.getElementById('shopping-bag-btn'),
            document.getElementById('shopping-bag-btn-lancamentos'),
            document.getElementById('shopping-bag-btn-biquinis'),
            document.getElementById('shopping-bag-btn-maios'),
            document.getElementById('shopping-bag-btn-vestidos')
        ];

        log('🔧 Verificação final dos botões do carrinho:');
        
        cartButtons.forEach((btn, index) => {
            if (btn) {
                // Garantir que o botão esteja visível e funcional
                btn.style.display = 'inline-flex';
                btn.style.visibility = 'visible';
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'auto';
                
                // Re-renderizar ícones Lucide se necessário
                const icon = btn.querySelector('[data-lucide]');
                if (icon && !icon.querySelector('svg')) {
                    log(`🔄 Re-renderizando ícone Lucide no botão ${index}`);
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons({ icons: { [icon.getAttribute('data-lucide')]: icon } });
                    }
                }
                
                log(`✅ Botão ${index} verificado e ajustado`);
            }
        });
    };

    // Executar verificação final após 2 segundos (garantir que tudo carregou)
    setTimeout(ensureCartButtonsVisible, 2000);

});
*/ // END-OLD