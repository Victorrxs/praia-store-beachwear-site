// Since lucide is loaded from a CDN, we need to declare it to TypeScript
// to avoid type errors.
declare const lucide: {
    createIcons: () => void;
};

interface Product {
    id: string;
    name: string;
    price: number;
    imageSrc: string;
}

document.addEventListener('DOMContentLoaded', () => {

    // --- State ---
    let cart: Product[] = [];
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
    const cartTotalEl = document.getElementById('cart-total');
    const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');


    // --- Functions ---

    const toggleCart = () => {
        cartSidebar?.classList.toggle('is-open');
        cartOverlay?.classList.toggle('is-visible');
    };

    const updateCartUI = () => {
        if (!cartCountEl || !cartItemsContainer || !cartTotalEl) return;

        // Update cart count badge
        if (cart.length > 0) {
            cartCountEl.textContent = cart.length.toString();
            cartCountEl.classList.add('visible');
        } else {
            cartCountEl.classList.remove('visible');
        }

        // Update cart items
        cartItemsContainer.innerHTML = ''; // Clear existing items
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="text-cinza-medio text-center">Seu carrinho está vazio.</p>';
        } else {
            cart.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.className = 'flex items-center mb-4';
                itemEl.innerHTML = `
                    <img src="${item.imageSrc}" alt="${item.name}" class="w-16 h-20 object-cover mr-4">
                    <div class="flex-grow">
                        <h4 class="text-sm font-semibold">${item.name}</h4>
                        <p class="text-cinza-medio">R$ ${item.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <button class="remove-from-cart-btn p-1 text-cinza-areia hover:text-cinza-grafite" data-id="${item.id}">
                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        // Update cart total
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartTotalEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
        
        // Re-initialize icons and event listeners for new elements
        lucide.createIcons();
        addRemoveEventListeners();
    };

    const addToCart = (product: Product) => {
        // Check if product is already in cart to avoid duplicates
        if (!cart.some(item => item.id === product.id)) {
            cart.push(product);
            updateCartUI();
        } else {
            console.log("Produto já está no carrinho.");
        }
    };
    
    const removeFromCart = (productId: string) => {
        cart = cart.filter(item => item.id !== productId);
        updateCartUI();
    };

    const addRemoveEventListeners = () => {
        document.querySelectorAll('.remove-from-cart-btn').forEach(button => {
            button.addEventListener('click', (e) => {
                const target = e.currentTarget as HTMLButtonElement;
                const productId = target.dataset.id;
                if (productId) {
                    removeFromCart(productId);
                }
            });
        });
    }

    const generateWhatsAppMessage = () => {
        if (cart.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        let message = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
        cart.forEach(item => {
            message += `- ${item.name} (R$ ${item.price.toFixed(2).replace('.', ',')})\n`;
        });
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        message += `\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
        
        window.open(whatsappUrl, '_blank');
    };

    // --- Initial Setup & Event Listeners ---

    // Initialize Lucide icons
    lucide.createIcons();
    updateCartUI();

    // Mobile Menu Toggle
    if (menuToggle && mobileMenu && header) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            if (!mobileMenu.classList.contains('hidden') && window.scrollY <= 50) {
                header.classList.add('scrolled');
            } else if (window.scrollY <= 50) {
                 header.classList.remove('scrolled');
            }
        });
    }

    // Carousel Logic
    function setupCarousel(carouselId: string, prevBtnClass: string, nextBtnClass: string) {
        const carousel = document.getElementById(carouselId) as HTMLElement;
        const prevBtn = document.querySelector(prevBtnClass) as HTMLButtonElement;
        const nextBtn = document.querySelector(nextBtnClass) as HTMLButtonElement;
        
        if (!carousel || !prevBtn || !nextBtn) return;

        const scrollStep = () => {
            const item = carousel.querySelector('.carousel-item') as HTMLElement;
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
    setupCarousel('carousel-2', '.carousel-prev-2', '.carousel-next-2');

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

    const elementsToAnimate = document.querySelectorAll('.fade-in-up');
    elementsToAnimate.forEach(el => observer.observe(el));
    
    // Header Scroll Logic
    if (header && mobileMenu) {
        window.addEventListener('scroll', () => {
            if (!mobileMenu.classList.contains('hidden')) return;
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Product Interaction Logic
    document.querySelectorAll('#carousel-1 .product-item').forEach(item => {
        const button = item.querySelector('.add-to-cart-btn') as HTMLButtonElement;
        const productData = (item as HTMLElement).dataset;

        item.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            // Only show button if the click is not on the button itself
            if (target.closest('.add-to-cart-btn')) return;

            document.querySelectorAll('.add-to-cart-btn.is-visible').forEach(visibleBtn => {
                if (visibleBtn !== button) visibleBtn.classList.remove('is-visible');
            });
            if (button) button.classList.toggle('is-visible');
        });

        if (button && productData.id && productData.name && productData.price && productData.imageSrc) {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                
                const product: Product = {
                    id: productData.id,
                    name: productData.name,
                    price: parseFloat(productData.price),
                    imageSrc: productData.imageSrc
                };

                addToCart(product);
                button.textContent = 'Adicionado!';

                if (!cartSidebar?.classList.contains('is-open')) {
                    toggleCart();
                }

                setTimeout(() => {
                    button.classList.remove('is-visible');
                    setTimeout(() => {
                        button.textContent = 'adicionar ao carrinho';
                    }, 300);
                }, 1500);
            });
        }
    });

    // Cart Sidebar Listeners
    shoppingBagBtn?.addEventListener('click', toggleCart);
    closeCartBtn?.addEventListener('click', toggleCart);
    cartOverlay?.addEventListener('click', toggleCart);
    whatsappCheckoutBtn?.addEventListener('click', generateWhatsAppMessage);

});
