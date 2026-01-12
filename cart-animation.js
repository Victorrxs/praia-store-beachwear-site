// Sistema de debug condicional
const DEBUG = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
const log = DEBUG ? console.log.bind(console) : () => {};

// Sistema de animação do carrinho para páginas específicas
(() => {
    if (DEBUG) {
        log('🛒 Cart Animation Script carregado!');
    }

    let cart = [];
    const WHATSAPP_NUMBER = '5581996992616';

    // DOM Elements
    const shoppingBagBtn = document.getElementById('shopping-bag-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');
    
    // Menu Mobile Elements
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    // Functions
    const toggleCart = () => {
        cartSidebar?.classList.toggle('is-open');
        cartOverlay?.classList.toggle('is-visible');
    };

    const updateCartUI = () => {
        if (!cartCountEl || !cartItemsContainer) return;

        log('Atualizando carrinho:', cart);

        // Update cart count badge
        if (cart.length > 0) {
            cartCountEl.textContent = cart.length.toString();
            cartCountEl.classList.add('visible');
        } else {
            cartCountEl.classList.remove('visible');
        }

        // Update cart items
        cartItemsContainer.innerHTML = '';
        const emptyMessage = document.getElementById('empty-cart-message');
        
        if (cart.length === 0) {
            if (emptyMessage) {
                emptyMessage.style.display = 'block';
            }
        } else {
            if (emptyMessage) {
                emptyMessage.style.display = 'none';
            }
            cart.forEach(item => {
                log('Criando item do carrinho:', item);
                const itemEl = document.createElement('div');
                itemEl.className = 'flex items-center mb-4 cart-item float-animation';
                itemEl.innerHTML = `
                    <img src="${item.imageSrc}" alt="${item.name}" class="w-16 h-20 object-cover mr-4">
                    <div class="flex-grow">
                        <h4 class="text-sm font-semibold">${item.name}</h4>
                    </div>
                    <button class="remove-from-cart-btn p-1 text-cinza-areia hover:text-cinza-grafite" data-id="${item.id}">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        // Re-initialize icons and event listeners for new elements
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        addRemoveEventListeners();
    };

    const addToCart = (product) => {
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
        
        const cartRect = cartIcon.getBoundingClientRect();

        // Adicionar efeito na imagem original
        productImage.classList.add('flying-effect');

        // Criar elemento de animação
        const flyingProduct = document.createElement('div');
        flyingProduct.className = 'flying-product';
        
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
    };

    const generateWhatsAppMessage = () => {
        if (cart.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        let message = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
        cart.forEach(item => {
            message += `- ${item.name}\n`;
        });

        message += `\nTotal de itens: ${cart.length}`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    };

    // Event Listeners
    shoppingBagBtn?.addEventListener('click', toggleCart);
    closeCartBtn?.addEventListener('click', toggleCart);
    cartOverlay?.addEventListener('click', toggleCart);
    whatsappCheckoutBtn?.addEventListener('click', generateWhatsAppMessage);
    
    // Botão "Continuar Comprando"
    const continueShoppingBtn = document.getElementById('continue-shopping-btn');
    continueShoppingBtn?.addEventListener('click', toggleCart);

    // Mobile Menu Toggle
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            // Adiciona animação do hamburger (X)
            menuToggle.classList.toggle('active');
        });
    }

    // Adicionar event listeners para os botões de adicionar ao carrinho
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const button = e.target;
            const productCard = button.closest('.product-card');
            const productImage = productCard.querySelector('img');
            
            const product = {
                id: button.dataset.id,
                name: button.dataset.name,
                imageSrc: productImage ? productImage.src : ''
            };

            log('Produto adicionado:', product);
            
            // Verificar se produto já está no carrinho
            if (!cart.some(item => item.id === product.id)) {
                // Adicionar efeito visual imediato no botão
                button.style.background = '#10B981';
                button.textContent = 'Adicionando...';
                
                // Animar produto voando para o carrinho se imagem existir
                if (productImage) {
                    animateProductToCart(productImage, () => {
                        // Callback executado após a animação
                        addToCart(product);
                        button.textContent = '✓ Adicionado!';
                        
                        // Resetar botão após 2 segundos
                        setTimeout(() => {
                            button.style.background = 'var(--bege-claro)';
                            button.textContent = 'Adicionar ao Carrinho';
                        }, 2000);
                    });
                } else {
                    // Fallback se não encontrar imagem
                    addToCart(product);
                    button.textContent = '✓ Adicionado!';
                    
                    setTimeout(() => {
                        button.style.background = 'var(--bege-claro)';
                        button.textContent = 'Adicionar ao Carrinho';
                    }, 2000);
                }
            } else {
                button.style.background = '#F59E0B';
                button.textContent = 'Já no carrinho!';
                
                setTimeout(() => {
                    button.style.background = 'var(--bege-claro)';
                    button.textContent = 'Adicionar ao Carrinho';
                }, 2000);
            }
        });
    });

    // Initialize cart UI
    updateCartUI();

    // Initialize Lucide icons if available
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});