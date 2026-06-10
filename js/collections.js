/* 
=========================================
   ÉLAN BOUTIQUE - COLLECTIONS ENGINE
   Product Data & Interactive Grid (2026)
=========================================
*/

// 1. Premium Product Database
const ELAN_PRODUCTS = [
    {
        id: "elan-01",
        name: "Handwoven Ivory Organza Saree",
        category: "Sarees",
        price: 28500,
        image: "assets/images/ethnic_wear.png",
        description: "Exquisitely woven organza saree featuring delicate hand-embroidered floral motifs and a fine antique gold zari border. Crafted by master weavers in Banaras, it includes an unstitched premium matching silk blouse piece.",
        sizes: ["Free Size"],
        colors: ["#FAF9F5", "#EAD5CD"],
        colorsNames: ["Ivory White", "Muted Blush"],
        trending: true,
        tag: "Best Seller"
    },
    {
        id: "elan-02",
        name: "Midnight Black Silk Banarasi Saree",
        category: "Sarees",
        price: 42000,
        image: "assets/images/hero_banner.png",
        description: "Classic heritage Banarasi saree in pure mulberry silk, handcrafted with intricate floral jaal patterns using fine gold metallic threads. Features a heavy gold pallu, representing luxury Indian handcraft.",
        sizes: ["Free Size"],
        colors: ["#111111", "#C5A059"],
        colorsNames: ["Velvet Black", "Antique Gold"],
        trending: false,
        tag: "Heritage"
    },
    {
        id: "elan-03",
        name: "Tailored Ivory Double-Breasted Blazer",
        category: "Western Wear",
        price: 14200,
        image: "assets/images/contemporary_wear.png",
        description: "A modern wardrobe staple. Structured silhouette, double-breasted custom gold button closure, tailored from a premium stretch crepe blend with smooth inner lining. Designed for contemporary elegance.",
        sizes: ["XS", "S", "M", "L", "XL"],
        colors: ["#FAF9F5", "#111111"],
        colorsNames: ["Ivory", "Matte Black"],
        trending: true,
        tag: "Modern Icon"
    },
    {
        id: "elan-04",
        name: "Champagne Draped Satin Gown",
        category: "Western Wear",
        price: 22000,
        image: "assets/images/contemporary_wear.png",
        description: "Elegant floor-length draped satin gown featuring a sophisticated cowl neckline, open back detail, and a subtle thigh-high slit. Glides smoothly with your movements, perfect for evening cocktails.",
        sizes: ["S", "M", "L"],
        colors: ["#E5C180", "#FAF9F5", "#EAD5CD"],
        colorsNames: ["Champagne", "Warm Ivory", "Soft Blush"],
        trending: false,
        tag: "Exclusive"
    },
    {
        id: "elan-05",
        name: "Champagne Gold Zardozi Lehenga",
        category: "Bridal",
        price: 185000,
        image: "assets/images/bridal_collection.png",
        description: "Bespoke bridal lehenga set featuring champagne gold heavy zardozi embroidery, hand-sewn glass pearls, and detailed sequin borders. Comes with a raw silk blouse and a premium sheer net dupatta. Custom sizing included.",
        sizes: ["Custom Tailoring"],
        colors: ["#E5C180", "#FAF9F5"],
        colorsNames: ["Champagne Gold", "Ivory Silk"],
        trending: true,
        tag: "Bridal Couture"
    },
    {
        id: "elan-06",
        name: "Crimson Silk Royal Heritage Lehenga",
        category: "Bridal",
        price: 245000,
        image: "assets/images/ethnic_wear.png",
        description: "An heirloom crimson red handloom raw silk lehenga embellished with traditional dabka, zardozi, and gota craft, reflecting imperial bridal heritage. Hand-embroidered over 240 artisan hours.",
        sizes: ["Custom Tailoring"],
        colors: ["#8B0000", "#C5A059"],
        colorsNames: ["Royal Crimson", "Gilded Gold"],
        trending: false,
        tag: "Masterpiece"
    },
    {
        id: "elan-07",
        name: "Pastel Mint Hand-Embroidered Kurta",
        category: "Kurtis",
        price: 12500,
        image: "assets/images/ethnic_wear.png",
        description: "Crafted in fine chanderi silk with delicate pastel thread embroidery and scalloped border details. Comes with custom matching palazzo pants and a sheer organza block-printed dupatta.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#D8F3E5", "#FAF9F5"],
        colorsNames: ["Mint Green", "Warm White"],
        trending: false,
        tag: "New In"
    },
    {
        id: "elan-08",
        name: "Peach Blossom Silk Anarkali Set",
        category: "Kurtis",
        price: 18900,
        image: "assets/images/ethnic_wear.png",
        description: "A flowing floor-length silk Anarkali kurta featuring a detailed gold-printed yoke, delicate mirror work details, and a pure silk organza block-printed dupatta.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#EAD5CD", "#FAF9F5"],
        colorsNames: ["Peach Blush", "Off-White"],
        trending: false,
        tag: "Chic"
    },
    {
        id: "elan-09",
        name: "Bespoke Gilded Pearl Handbag",
        category: "Accessories",
        price: 9800,
        image: "assets/images/accessories.png",
        description: "Handcrafted structured top-handle frame clutch, adorned with hand-threaded fresh water seed pearls, luxury gold hardware, and a detachable metal chain. Made for signature evening styling.",
        sizes: ["One Size"],
        colors: ["#FAF9F5", "#C5A059"],
        colorsNames: ["Pearl Cream", "Polished Gold"],
        trending: true,
        tag: "Atelier Accent"
    },
    {
        id: "elan-10",
        name: "Handcrafted Antique Polki Choker",
        category: "Accessories",
        price: 35000,
        image: "assets/images/accessories.png",
        description: "Bespoke semi-precious antique Polki choker set, highlighted with green glass beads, raw pearls, and adjustable thread closure. Includes matching heavy drop earrings.",
        sizes: ["One Size"],
        colors: ["#C5A059", "#005C53"],
        colorsNames: ["Gold Polki", "Emerald Accents"],
        trending: false,
        tag: "Heritage Craft"
    },
    {
        id: "elan-11",
        name: "Velvet Night Cocktail Suit",
        category: "Party Wear",
        price: 26500,
        image: "assets/images/contemporary_wear.png",
        description: "Plush velvet single-breasted blazer and slim-fit trousers in deep midnight black, featuring satin-faced peak lapels. Tailored for absolute presence at evening galas.",
        sizes: ["XS", "S", "M", "L"],
        colors: ["#111111", "#1C2D42"],
        colorsNames: ["Midnight Black", "Royal Navy"],
        trending: false,
        tag: "Limited Release"
    },
    {
        id: "elan-12",
        name: "Emerald Dream Silk Gown",
        category: "Party Wear",
        price: 34000,
        image: "assets/images/hero_banner.png",
        description: "Stunning jewel-toned emerald green gown, featuring custom asymmetric draping, hand-pleated waist details, and lightweight silk satin finish. Creates an ethereal silhouette.",
        sizes: ["S", "M", "L", "XL"],
        colors: ["#0B3C2B", "#FAF9F5"],
        colorsNames: ["Emerald Green", "Warm Ivory"],
        trending: false,
        tag: "Designer Pick"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 2. Local State variables
    let currentCategory = "all";
    let searchQuery = "";
    let sortOption = "default";
    let showOnlyWishlist = false;

    // Elements
    const collectionsGrid = document.getElementById('collections-grid-container');
    const filterPillsContainer = document.getElementById('filter-pills-container');
    const searchInput = document.getElementById('collection-search-input');
    const sortSelect = document.getElementById('collection-sort-select');
    const pageHeaderTitle = document.getElementById('collection-main-title');
    const pageHeaderSubtitle = document.getElementById('collection-subtitle-tag');
    const pageHeaderTagline = document.getElementById('collection-tagline');
    
    // Modal Elements
    const modalOverlay = document.getElementById('global-product-modal');
    const modalContent = document.getElementById('global-modal-content');

    // 3. Render Home Page Trending Grid (If container exists on home page)
    const homeTrendingContainer = document.getElementById('trending-products-container');
    if (homeTrendingContainer) {
        renderTrendingProducts(homeTrendingContainer);
    }

    // 4. Initialize Collections Page Logic (If collections elements exist)
    if (collectionsGrid) {
        // Parse Query Parameters for deep linking
        parseUrlQueryParams();

        // Initial Grid Render
        renderGrid();

        // Event Listeners for Filters
        if (filterPillsContainer) {
            filterPillsContainer.addEventListener('click', (e) => {
                if (e.target.classList.contains('filter-pill')) {
                    document.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
                    e.target.classList.add('active');
                    currentCategory = e.target.getAttribute('data-category');
                    showOnlyWishlist = false; // Turn off wishlist view on category switch
                    resetHeaderInfo();
                    renderGrid();
                }
            });
        }

        // Real-time Search Input
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value.toLowerCase().trim();
                renderGrid();
            });
        }

        // Sort Selection
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                sortOption = e.target.value;
                renderGrid();
            });
        }
    }

    // 5. Parse Deep Linking Parameters
    function parseUrlQueryParams() {
        const params = new URLSearchParams(window.location.search);
        
        // Category link
        const categoryParam = params.get('category');
        if (categoryParam) {
            currentCategory = categoryParam;
            // Activate corresponding button
            document.querySelectorAll('.filter-pill').forEach(btn => {
                if (btn.getAttribute('data-category') === currentCategory) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }

        // Search open/focus
        const searchParam = params.get('search');
        if (searchParam && searchInput) {
            setTimeout(() => {
                const searchContainer = document.getElementById('search-bar-container');
                if (searchContainer) {
                    searchContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    searchInput.focus();
                }
            }, 800);
        }

        // Wishlist view
        const wishlistParam = params.get('wishlist');
        if (wishlistParam) {
            showOnlyWishlist = true;
            if (pageHeaderTitle) {
                pageHeaderTitle.innerHTML = "Your <span>Wishlist</span>";
                pageHeaderSubtitle.textContent = "Selected Elegance";
                pageHeaderTagline.textContent = "Your curated collection of premium ÉLAN boutique pieces.";
            }
            // Deactivate all pills
            document.querySelectorAll('.filter-pill').forEach(btn => btn.classList.remove('active'));
        }
    }

    // Reset Header on category changes
    function resetHeaderInfo() {
        if (pageHeaderTitle) {
            pageHeaderTitle.innerHTML = "Atelier <span>Collections</span>";
            pageHeaderSubtitle.textContent = "Seasonal Lookbook";
            pageHeaderTagline.textContent = "Browse our curated designs tailored for bespoke elegance and modern styling.";
        }
    }

    // 6. Primary Rendering Functions
    function renderGrid() {
        if (!collectionsGrid) return;
        
        collectionsGrid.innerHTML = '';
        
        // Retrieve Wishlist from localStorage
        const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];

        // Filter Products
        let filteredProducts = ELAN_PRODUCTS.filter(product => {
            // Category check
            const matchesCategory = currentCategory === "all" || product.category === currentCategory;
            
            // Search text check
            const matchesSearch = product.name.toLowerCase().includes(searchQuery) || 
                                  product.category.toLowerCase().includes(searchQuery) ||
                                  product.description.toLowerCase().includes(searchQuery);
            
            // Wishlist toggle check
            const matchesWishlist = !showOnlyWishlist || wishlist.includes(product.id);

            return matchesCategory && matchesSearch && matchesWishlist;
        });

        // Sort Products
        if (sortOption === "price-asc") {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (sortOption === "price-desc") {
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if (sortOption === "name-asc") {
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        }

        // Render Cards
        if (filteredProducts.length === 0) {
            collectionsGrid.innerHTML = `
                <div class="wishlist-empty-msg">
                    <i class="fa-regular fa-folder-open" style="font-size: 4rem; color: var(--accent-gold); margin-bottom: 2rem;"></i>
                    <p>No bespoke garments match your search criteria.</p>
                    ${showOnlyWishlist ? '<a href="collections.html" class="btn btn-outline" style="margin-top: 3rem;">Browse Shop</a>' : ''}
                </div>
            `;
            return;
        }

        filteredProducts.forEach(product => {
            const isWishlisted = wishlist.includes(product.id);
            const card = document.createElement('div');
            card.className = 'product-card reveal active';
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.tag ? `<span class="product-badge">${product.tag}</span>` : ''}
                    <div class="product-actions">
                        <button class="action-btn quick-view-btn" data-id="${product.id}" title="Quick View" aria-label="Quick View">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button class="action-btn wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="Add to Wishlist" aria-label="Add to Wishlist">
                            <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                </div>
            `;
            collectionsGrid.appendChild(card);
        });

        // Attach listeners to actions inside grid
        attachGridActionListeners();
    }

    function renderTrendingProducts(container) {
        container.innerHTML = '';
        const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
        const trendingItems = ELAN_PRODUCTS.filter(p => p.trending).slice(0, 4);

        trendingItems.forEach(product => {
            const isWishlisted = wishlist.includes(product.id);
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="product-badge">Trending</span>
                    <div class="product-actions">
                        <button class="action-btn quick-view-btn" data-id="${product.id}" title="Quick View" aria-label="Quick View">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button class="action-btn wishlist-btn ${isWishlisted ? 'active' : ''}" data-id="${product.id}" title="Add to Wishlist" aria-label="Add to Wishlist">
                            <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
                </div>
            `;
            container.appendChild(card);
        });

        attachGridActionListeners();
    }

    // 7. Grid Action Listeners
    function attachGridActionListeners() {
        // Quick View triggers
        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.getAttribute('data-id');
                openProductModal(productId);
            });
        });

        // Wishlist triggers
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const productId = btn.getAttribute('data-id');
                toggleWishlist(productId, btn);
            });
        });
    }

    // 8. Wishlist Handling Logic
    function toggleWishlist(id, elementButton) {
        let wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
        const index = wishlist.indexOf(id);

        if (index > -1) {
            // Remove
            wishlist.splice(index, 1);
            if (elementButton) {
                elementButton.classList.remove('active');
                const heartIcon = elementButton.querySelector('i');
                if (heartIcon) {
                    heartIcon.className = 'fa-regular fa-heart';
                }
            }
        } else {
            // Add
            wishlist.push(id);
            if (elementButton) {
                elementButton.classList.add('active');
                const heartIcon = elementButton.querySelector('i');
                if (heartIcon) {
                    heartIcon.className = 'fa-solid fa-heart';
                }
            }
        }

        localStorage.setItem('elan_wishlist', JSON.stringify(wishlist));
        
        // Update global counter in nav
        if (window.updateGlobalWishlistCount) {
            window.updateGlobalWishlistCount();
        }

        // If we are currently on the wishlist page view, re-render the grid instantly
        if (showOnlyWishlist) {
            renderGrid();
        }
    }

    // 9. Product Modal Rendering
    function openProductModal(id) {
        const product = ELAN_PRODUCTS.find(p => p.id === id);
        if (!product || !modalOverlay || !modalContent) return;

        const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
        const isWishlisted = wishlist.includes(product.id);

        // Generate size pills markup
        let sizesMarkup = '';
        product.sizes.forEach((size, idx) => {
            sizesMarkup += `<div class="size-pill ${idx === 0 ? 'active' : ''}" data-size="${size}">${size}</div>`;
        });

        // Generate color dot markup
        let colorsMarkup = '';
        product.colors.forEach((color, idx) => {
            colorsMarkup += `
                <div class="color-dot ${idx === 0 ? 'active' : ''}" 
                     style="background-color: ${color};" 
                     data-color="${color}" 
                     title="${product.colorsNames[idx] || ''}">
                </div>`;
        });

        modalContent.innerHTML = `
            <button class="modal-close" id="modal-close-btn" aria-label="Close Modal"><i class="fa-solid fa-xmark"></i></button>
            <div class="modal-grid">
                <div class="modal-gallery">
                    <img src="${product.image}" alt="${product.name}" id="modal-primary-image">
                </div>
                <div class="modal-details">
                    <span class="product-category" style="text-align: left; margin-bottom: 0.5rem;">${product.category}</span>
                    <h2 class="modal-title">${product.name}</h2>
                    <span class="modal-price">₹${product.price.toLocaleString('en-IN')}</span>
                    
                    <p class="modal-desc">${product.description}</p>
                    
                    <!-- Color Options -->
                    <div class="modal-options-block">
                        <span class="modal-option-title">Select Color</span>
                        <div class="modal-colors">
                            ${colorsMarkup}
                        </div>
                    </div>
                    
                    <!-- Size Options -->
                    <div class="modal-options-block">
                        <span class="modal-option-title">Select Size</span>
                        <div class="modal-sizes">
                            ${sizesMarkup}
                        </div>
                    </div>
                    
                    <!-- CTA Buttons -->
                    <div class="modal-cta-box">
                        <button class="btn btn-primary" id="modal-book-cta">Book styling appointment</button>
                        <button class="btn btn-outline modal-wishlist-toggle ${isWishlisted ? 'active' : ''}" id="modal-wish-cta" style="flex-grow: 0; width: 6rem; padding: 0;">
                            <i class="${isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Show Modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop body scroll

        // Modal Action Hooks
        const closeBtn = document.getElementById('modal-close-btn');
        closeBtn.addEventListener('click', closeProductModal);

        // Click outside container closes modal
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) closeProductModal();
        });

        // Color selector interactivity
        const colorDots = modalContent.querySelectorAll('.color-dot');
        colorDots.forEach(dot => {
            dot.addEventListener('click', () => {
                colorDots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
            });
        });

        // Size selector interactivity
        const sizePills = modalContent.querySelectorAll('.size-pill');
        sizePills.forEach(pill => {
            pill.addEventListener('click', () => {
                sizePills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
            });
        });

        // Book Appointment redirection (passing product name query)
        const bookCta = document.getElementById('modal-book-cta');
        bookCta.addEventListener('click', () => {
            closeProductModal();
            const activeSize = modalContent.querySelector('.size-pill.active').getAttribute('data-size');
            window.location.href = `booking.html?product=${encodeURIComponent(product.name)}&size=${encodeURIComponent(activeSize)}`;
        });

        // Modal Wishlist trigger
        const modalWishCta = document.getElementById('modal-wish-cta');
        modalWishCta.addEventListener('click', () => {
            toggleWishlist(product.id, null); // update local storage
            
            // Sync current modal state visual
            const wishlist = JSON.parse(localStorage.getItem('elan_wishlist')) || [];
            const isNowWishlisted = wishlist.includes(product.id);
            modalWishCta.classList.toggle('active', isNowWishlisted);
            modalWishCta.querySelector('i').className = isNowWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
            
            // Sync grid item visual in background if on shop page
            renderGrid();
        });
    }

    function closeProductModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Resume body scroll
        }
    }
});
