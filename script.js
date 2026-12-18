/**
 * Script simplificado para el menú web de Oye Bonita
 * Versión optimizada para móviles y diseño minimalista
 */

(function() {
    'use strict';

    // Estado de la aplicación
    let menuData = null;
    
    // Elementos DOM
    let categoryButtons = null;
    let menuGrids = {};

    // Utilidades
    const Utils = {
        formatPrice: function(price) {
            return new Intl.NumberFormat('es-CO', {
                style: 'currency',
                currency: 'COP',
                minimumFractionDigits: 0
            }).format(price);
        },
        
        log: function(message) {
            console.log(`[Oye Bonita] ${message}`);
        },
        
        handleError: function(error, context) {
            console.error(`[Oye Bonita] Error en ${context}:`, error);
        }
    };

    // Compara texto sin importar tildes, mayúsculas ni signos.
    function normalizeText(value) {
        return String(value == null ? '' : value)
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/['’`]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function escapeHtml(value) {
        return String(value == null ? '' : value).replace(/[&<>"']/g, function(ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    // Carga de datos (usa datos embebidos para funcionar sin servidor)
    function transformAndStoreData(data) {
        menuData = {};
        if (data.categories && Array.isArray(data.categories)) {
            data.categories.forEach(category => {
                if (category.hasSubcategories && category.subcategories) {
                    menuData[category.id] = {
                        hasSubcategories: true,
                        subcategories: category.subcategories.map(subcat => ({
                            id: subcat.id,
                            name: subcat.name,
                            description: subcat.description || '',
                            items: subcat.items.map(item => ({
                                id: item.id,
                                nombre: item.name,
                                descripcion: item.description,
                                precio: item.price,
                                tags: item.tags || [],
                                award: item.award || null
                            }))
                        }))
                    };
                } else {
                    menuData[category.id] = category.items.map(item => ({
                        id: item.id,
                        nombre: item.name,
                        descripcion: item.description,
                        precio: item.price,
                        tags: item.tags || [],
                        award: item.award || null
                    }));
                }
            });
        }
    }

    async function loadMenuData() {
        try {
            if (window.EMBEDDED_MENU_DATA) {
                Utils.log('Usando datos de menú embebidos');
                transformAndStoreData(window.EMBEDDED_MENU_DATA);
                return menuData;
            }
            throw new Error('No se encontraron datos embebidos del menú');
        } catch (error) {
            Utils.handleError(error, 'loadMenuData');
            return getFallbackData();
        }
    }

    // Datos de respaldo
    function getFallbackData() {
        return {
            entradas: [
                {
                    id: 1,
                    nombre: "Chorizos Caramelizados",
                    descripcion: "Chorizos artesanales caramelizados con panela y especias, acompañados de patacón.",
                    precio: 18000,
                    tags: ["Recomendado", "Picante"]
                },
                {
                    id: 2,
                    nombre: "Patacón Tentación",
                    descripcion: "Patacón crujiente con queso costeño, carne desmechada y guacamole.",
                    precio: 22000,
                    tags: ["Recomendado"]
                }
            ],
            hamburguesas: [
                {
                    id: 3,
                    nombre: "Hamburguesa Vallenata",
                    descripcion: "Carne de res 200g, queso costeño, aguacate, cebolla caramelizada y salsa especial.",
                    precio: 25000,
                    tags: ["Recomendado"]
                }
            ],
            "para-picar": [
                {
                    id: 4,
                    nombre: "Picada Familiar",
                    descripcion: "Variedad de carnes, chorizo, patacón, arepa y ensalada para 4 personas.",
                    precio: 55000,
                    tags: ["Para compartir"]
                }
            ],
            licores: [
                {
                    id: 5,
                    nombre: "Ron Viejo de Caldas",
                    descripcion: "Añejado 8 años, servido en copa de brandy.",
                    precio: 18000,
                    tags: ["Premium"]
                }
            ],
            cocteles: [
                {
                    id: 6,
                    nombre: "Cóctel Vallenato",
                    descripcion: "Mezcla secreta de frutas tropicales, ron y un toque de canela.",
                    precio: 22000,
                    tags: ["Especialidad"]
                }
            ]
        };
    }

    // Obtiene items por categoría
    function getItemsByCategory(category) {
        if (!menuData || !menuData[category]) {
            const fallback = getFallbackData();
            return fallback[category] || [];
        }
        
        // Si la categoría tiene subcategorías, devolvemos la estructura completa
        if (menuData[category].hasSubcategories) {
            return menuData[category];
        }
        
        // Para categorías sin subcategorías, devolvemos el array de items
        return menuData[category];
    }

    // Crea elemento de item de menú simplificado
    function createMenuItemElement(item, showTags = true, headingTag = 'h4') {
        const div = document.createElement('div');
        div.className = 'menu-item-simple';
        div.dataset.itemId = item.id;
        
        // Crear tags HTML (solo si showTags es true y hay tags)
        let tagsHTML = '';
        if (showTags && item.tags && item.tags.length > 0) {
            tagsHTML = `
                <div class="menu-item-tags">
                    ${item.tags.map(tag => {
                        let tagClass = '';
                        if (tag.toLowerCase().includes('recomendado')) tagClass = 'recommended';
                        if (tag.toLowerCase().includes('nuevo')) tagClass = 'new';
                        return `<span class="menu-item-tag ${tagClass}">${tag}</span>`;
                    }).join('')}
                </div>
            `;
        }
        
        let awardHTML = '';
        if (item.award) {
            awardHTML = `<span class="menu-item-award"><svg class="icon" aria-hidden="true"><use href="#i-trofeo"></use></svg> ${item.award}</span>`;
        }

        const heading = headingTag === 'h5' ? 'h5' : 'h4';
        const descriptionHTML = item.descripcion
            ? `<p class="menu-item-description">${item.descripcion}</p>`
            : '';

        div.innerHTML = `
            <div class="menu-item-info">
                <${heading} class="menu-item-title">${item.nombre}${awardHTML}</${heading}>
                ${descriptionHTML}
                ${tagsHTML}
            </div>
            <div class="menu-item-price">${Utils.formatPrice(item.precio)}</div>
        `;
        
        return div;
    }

    // Renderiza items en formato simplificado
    function renderMenuItems(category, items) {
        const container = menuGrids[category];
        if (!container) return;
        
        // Limpiar contenido existente
        container.innerHTML = '';
        
        if (!items || (Array.isArray(items) && items.length === 0)) {
            container.innerHTML = `
                <div class="no-items">
                    <p>No hay items disponibles en esta categoría.</p>
                </div>
            `;
            return;
        }
        
        // Si la categoría tiene subcategorías (licores, cócteles)
        if (items.hasSubcategories && items.subcategories) {
            // No mostrar tags en licores y cócteles
            const showTags = !(category === 'licores' || category === 'cocteles');
            renderSubcategories(container, items.subcategories, showTags);
            return;
        }
        
        // Para categorías sin subcategorías (entradas, hamburguesas, etc.)
        // Crear items simplificados (mostrar tags en estas categorías)
        items.forEach(item => {
            const itemElement = createMenuItemElement(item, true);
            container.appendChild(itemElement);
        });
    }
    
    // Renderiza subcategorías con sus items
    function renderSubcategories(container, subcategories, showTags = false) {
        subcategories.forEach(subcategory => {
            // Crear contenedor de subcategoría
            const subcategoryDiv = document.createElement('div');
            subcategoryDiv.className = 'menu-subcategory';
            
            // Título de la subcategoría
            const title = document.createElement('h4');
            title.className = 'subcategory-title';
            title.textContent = subcategory.name;
            subcategoryDiv.appendChild(title);
            
            // Descripción de la subcategoría (si existe, ej: nota sobre micheladas)
            if (subcategory.description) {
                const descriptionEl = document.createElement('p');
                descriptionEl.className = 'subcategory-description';
                descriptionEl.textContent = subcategory.description;
                subcategoryDiv.appendChild(descriptionEl);
            }
            
            // Contenedor para items de esta subcategoría
            const itemsContainer = document.createElement('div');
            itemsContainer.className = 'subcategory-items';
            
            // Renderizar items de la subcategoría
            if (subcategory.items && subcategory.items.length > 0) {
                subcategory.items.forEach(item => {
                    const itemElement = createMenuItemElement(item, showTags, 'h5');
                    itemsContainer.appendChild(itemElement);
                });
            } else {
                itemsContainer.innerHTML = '<p class="no-items">No hay items en esta subcategoría.</p>';
            }
            
            subcategoryDiv.appendChild(itemsContainer);
            container.appendChild(subcategoryDiv);
        });
    }

    // Carga todas las categorías del menú (dinámico - escanea el DOM)
    function loadAllCategories() {
        const categorySections = document.querySelectorAll('.menu-section[id]');
        categorySections.forEach(section => {
            const category = section.id;
            const items = getItemsByCategory(category);
            renderMenuItems(category, items);
        });
        
        Utils.log('Todas las categorías cargadas');
    }
    
    // Marca el chip activo y lo anuncia a tecnologías asistivas.
    function setActiveCategory(category) {
        if (!categoryButtons) return;
        categoryButtons.forEach(btn => {
            const isActive = btn.dataset.category === category;
            btn.classList.toggle('active', isActive);
            if (isActive) {
                btn.setAttribute('aria-current', 'true');
            } else {
                btn.removeAttribute('aria-current');
            }
        });
    }

    // Navega a una categoría específica (scroll suave)
    function navigateToCategory(category) {
        const targetSection = document.getElementById(category);
        if (!targetSection) return;
        setActiveCategory(category);
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        targetSection.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start'
        });
        Utils.log(`Navegando a categoría: ${category}`);
    }

    // El chip activo sigue a la sección que está bajo la cabecera.
    function setupScrollSpy() {
        if (!categoryButtons) return;
        const ids = Array.from(categoryButtons)
            .map(btn => btn.dataset.category)
            .filter(id => id && document.getElementById(id));
        let frame = null;

        function updateActiveCategory() {
            frame = null;
            const header = document.querySelector('.main-header');
            const subnav = document.querySelector('.menu-subnav');
            const line = (header ? header.offsetHeight : 0) + (subnav ? subnav.offsetHeight : 0) + 16;
            let current = null;
            ids.forEach(id => {
                const rect = document.getElementById(id).getBoundingClientRect();
                if (rect.top <= line && rect.bottom > line) current = id;
            });
            setActiveCategory(current);
        }

        function requestUpdate() {
            if (frame !== null) return;
            frame = requestAnimationFrame(updateActiveCategory);
        }

        window.addEventListener('scroll', requestUpdate, { passive: true });
        window.addEventListener('resize', requestUpdate);
        window.addEventListener('hashchange', requestUpdate);
        updateActiveCategory();
    }

    // Enlace discreto al final de cada sección para volver al inicio de la carta.
    function addBackToTopLinks() {
        document.querySelectorAll('.menu-section').forEach(section => {
            const container = section.querySelector('.container');
            if (!container) return;
            const link = document.createElement('a');
            link.className = 'back-to-top';
            link.href = '#top';
            link.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-subir"></use></svg><span>Volver arriba</span>';
            container.appendChild(link);
        });
    }

    // Configura event listeners
    function setupEventListeners() {
        // Botones de categoría (navegación a secciones)
        categoryButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const category = this.dataset.category;
                navigateToCategory(category);
            });
        });
        
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Navegación suave para enlaces internos
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: reduceMotion ? 'auto' : 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // Función para crear partículas flotantes
    function createParticles() {
        // Partículas doradas (originales)
        for (let i = 0; i < 15; i++) {
            const p = document.createElement('div');
            p.className = 'particle particle-gold';
            p.style.left = Math.random() * 100 + 'vw';
            p.style.animationDuration = (5 + Math.random() * 5) + 's';
            p.style.animationDelay = Math.random() * 5 + 's';
            document.body.appendChild(p);
        }
        
        // Partículas de colores (rojas, azules, verdes)
        const colors = ['particle-red', 'particle-blue', 'particle-green'];
        for (let i = 0; i < 10; i++) {
            const p = document.createElement('div');
            const colorClass = colors[Math.floor(Math.random() * colors.length)];
            p.className = `particle ${colorClass}`;
            p.style.left = Math.random() * 100 + 'vw';
            p.style.animationDuration = (7 + Math.random() * 8) + 's';
            p.style.animationDelay = Math.random() * 3 + 's';
            p.style.width = '3px';
            p.style.height = '3px';
            p.style.opacity = '0.4';
            document.body.appendChild(p);
        }
    }
    
    // Ornamento: instrumentos vallenatos en línea, detrás del contenido y con
    // menos frecuencia que las notas-emoji anteriores.
    function createFloatingMusicNotes() {
        const motifs = ['i-acordeon', 'i-caja', 'i-guacharaca'];
        const maxOnScreen = 2;
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

        function spawnNote() {
            if (reduceMotion.matches || document.querySelectorAll('.music-note').length >= maxOnScreen) return;

            const note = document.createElement('div');
            note.className = 'music-note music-note--vallenato';
            note.setAttribute('aria-hidden', 'true');
            note.innerHTML = `<svg class="icon icon--line" focusable="false"><use href="#${motifs[Math.floor(Math.random() * motifs.length)]}"></use></svg>`;

            note.style.left = (Math.random() * 80 + 10) + 'vw';

            const variant = Math.random() < 0.35 ? 'music-note--slow' : '';
            if (variant) note.classList.add(variant);

            const driftX = (Math.random() * 60 - 30) + 'px';
            const driftX2 = (Math.random() * 60 - 30) + 'px';
            const driftX3 = (Math.random() * 60 - 30) + 'px';
            const rotateDeg = (Math.random() * 40 - 20) + 'deg';
            const rotateDeg2 = (Math.random() * 40 - 20) + 'deg';
            const rotateDeg3 = (Math.random() * 40 - 20) + 'deg';

            note.style.setProperty('--drift-x', driftX);
            note.style.setProperty('--drift-x2', driftX2);
            note.style.setProperty('--drift-x3', driftX3);
            note.style.setProperty('--rotate-deg', rotateDeg);
            note.style.setProperty('--rotate-deg2', rotateDeg2);
            note.style.setProperty('--rotate-deg3', rotateDeg3);
            note.style.bottom = '-8vh';

            document.body.appendChild(note);

            const duration = variant === 'music-note--slow' ? 16000 : 11000;
            setTimeout(() => {
                if (note.parentNode) note.remove();
            }, duration + 2000);
        }

        // Un motivo cada 3–5,5 s; nunca más de dos simultáneos.
        function scheduleNextNote() {
            const delay = 3200 + Math.random() * 2400;
            setTimeout(() => {
                spawnNote();
                scheduleNextNote();
            }, delay);
        }

        setTimeout(spawnNote, 1500);
        setTimeout(scheduleNextNote, 3200);

        Utils.log('Motivos vallenatos flotantes creados');
    }

    // Inicializa elementos DOM (dinámico - escanea el DOM)
    function initDOM() {
        categoryButtons = document.querySelectorAll('.category-btn');
        
        menuGrids = {};
        document.querySelectorAll('.menu-grid[id]').forEach(grid => {
            const category = grid.id.replace(/-grid$/, '');
            menuGrids[category] = grid;
        });
    }

    // La cabecera y la barra de categorías son sticky. Este es su alto real:
    // lo usan la barra, los saltos de sección y el scroll-spy.
    function syncLayoutMetrics() {
        const header = document.querySelector('.main-header');
        const subnav = document.querySelector('.menu-subnav');
        if (!header) return;
        const headerHeight = header.offsetHeight;
        const subnavHeight = subnav ? subnav.offsetHeight : 0;
        if (headerHeight > 0) {
            const root = document.documentElement;
            root.style.setProperty('--header-h', headerHeight + 'px');
            root.style.setProperty('--subnav-h', subnavHeight + 'px');
            root.style.scrollPaddingTop = (headerHeight + subnavHeight + 8) + 'px';
        }
    }

    // Función para crear destellos dorados en la pantalla de carga
    function createGoldenSparkles() {
        const welcomeScreen = document.querySelector('.welcome-screen');
        if (!welcomeScreen) return;
        
        // Crear múltiples destellos
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'golden-sparkle';
                
                // Posición aleatoria dentro de la pantalla de carga
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                sparkle.style.left = x + '%';
                sparkle.style.top = y + '%';
                
                // Tamaño aleatorio
                const size = 4 + Math.random() * 8;
                sparkle.style.width = size + 'px';
                sparkle.style.height = size + 'px';
                
                // Intensidad del color
                const intensity = 0.6 + Math.random() * 0.4;
                sparkle.style.opacity = intensity.toString();
                
                // Color dorado con variaciones
                const goldVariations = ['#E6B325', '#F8E6A8', '#D4AF37', '#FFD700'];
                const goldColor = goldVariations[Math.floor(Math.random() * goldVariations.length)];
                sparkle.style.background = goldColor;
                sparkle.style.boxShadow = `0 0 ${10 + Math.random() * 15}px ${goldColor}, 0 0 ${20 + Math.random() * 30}px rgba(230, 179, 37, 0.7)`;
                
                welcomeScreen.appendChild(sparkle);
                
                // Animación combinada
                const duration = 2000 + Math.random() * 3000;
                const delay = Math.random() * 1000;
                
                // Animación de parpadeo
                sparkle.animate([
                    { opacity: 0, transform: 'scale(0.5)' },
                    { opacity: intensity, transform: 'scale(1.2)' },
                    { opacity: 0, transform: 'scale(0.5)' }
                ], {
                    duration: duration,
                    delay: delay,
                    easing: 'ease-in-out',
                    iterations: Infinity
                });
                
                // Animación de movimiento circular suave
                const moveX = (Math.random() * 40 - 20) + 'px';
                const moveY = (Math.random() * 40 - 20) + 'px';
                
                sparkle.animate([
                    { transform: 'translate(0, 0) rotate(0deg)' },
                    { transform: `translate(${moveX}, ${moveY}) rotate(180deg)` },
                    { transform: 'translate(0, 0) rotate(360deg)' }
                ], {
                    duration: duration * 1.5,
                    delay: delay,
                    easing: 'ease-in-out',
                    iterations: Infinity
                });
                
                // Eliminar destello cuando la pantalla de carga desaparezca
                const observer = new MutationObserver(() => {
                    if (!document.contains(welcomeScreen) || welcomeScreen.style.display === 'none') {
                        if (sparkle.parentNode) {
                            sparkle.remove();
                        }
                        observer.disconnect();
                    }
                });
                
                observer.observe(document.body, { childList: true, subtree: true });
            }, i * 200);
        }
    }

    // Funcionalidad de búsqueda
    function setupSearch() {
        const headerSearch = document.querySelector('.header-search');
        const searchInput = document.querySelector('.search-input');
        const clearButton = document.querySelector('.search-clear');
        const searchResults = document.querySelector('.search-results');
        const resultsList = document.querySelector('.search-results-list');
        const emptyState = document.querySelector('.search-empty');
        const statusEl = document.querySelector('.search-status');

        if (!headerSearch || !searchInput || !clearButton || !searchResults || !resultsList || !emptyState) {
            Utils.log('Elementos de búsqueda no encontrados');
            return;
        }

        const mobileSearch = window.matchMedia('(max-width: 768px)');
        function syncSearchPlaceholder() {
            searchInput.placeholder = mobileSearch.matches ? 'Buscar platos…' : 'Buscar platos, bebidas...';
        }
        syncSearchPlaceholder();
        if (mobileSearch.addEventListener) mobileSearch.addEventListener('change', syncSearchPlaceholder);

        const MIN_QUERY_LENGTH = 2;
        const categoryNames = {
            'entradas': ['entradas', 'entrada', 'aperitivos', 'aperitivo', 'inicio'],
            'hamburguesas': ['hamburguesas', 'hamburguesa', 'burger', 'burgers'],
            'para-picar': ['para picar', 'picar', 'picadas', 'picada', 'compartir', 'compartidos'],
            'comidas': ['comidas', 'comida', 'alimentos', 'platos fuertes', 'almuerzo', 'cena'],
            'licores': ['licores', 'licor', 'bebidas alcoholicas', 'bebidas alcohólicas', 'alcohol', 'tragos fuertes', 'aguardiente', 'ron', 'whisky', 'tequila', 'cervezas'],
            'cocteles': ['cocteles', 'coctel', 'tragos', 'bebidas', 'cocktails', 'mojitos', 'daiquiris', 'micheladas']
        };
        const categoryDisplayNames = {
            'entradas': 'Entradas',
            'hamburguesas': 'Hamburguesas',
            'para-picar': 'Para Picar',
            'comidas': 'Comidas',
            'licores': 'Licores',
            'cocteles': 'Cócteles'
        };
        const categoryDescriptions = {
            'entradas': 'Aperitivos y entradas para comenzar',
            'hamburguesas': 'Hamburguesas artesanales con ingredientes frescos',
            'para-picar': 'Platos para compartir en grupo',
            'comidas': 'Platos fuertes y comidas especiales',
            'licores': 'Bebidas alcohólicas y licores premium',
            'cocteles': 'Cócteles clásicos y de autor'
        };
        const normalizedCategoryNames = {};
        Object.keys(categoryNames).forEach(categoryId => {
            normalizedCategoryNames[categoryId] = categoryNames[categoryId].map(normalizeText);
        });

        // Índice plano de platos y bebidas, con sus campos ya normalizados.
        const searchIndex = [];
        for (const categoryId in menuData) {
            const categoryData = menuData[categoryId];
            if (categoryData.hasSubcategories) {
                categoryData.subcategories.forEach(subcat => {
                    subcat.items.forEach(item => {
                        searchIndex.push({
                            item: {
                                ...item,
                                category: categoryId,
                                subcategory: subcat.name,
                                subcategoryDescription: subcat.description || ''
                            },
                            name: normalizeText(item.nombre),
                            description: normalizeText(item.descripcion),
                            tags: (item.tags || []).map(normalizeText),
                            subcategory: normalizeText(subcat.name),
                            subcategoryDescription: normalizeText(subcat.description || '')
                        });
                    });
                });
            } else if (Array.isArray(categoryData)) {
                categoryData.forEach(item => {
                    searchIndex.push({
                        item: { ...item, category: categoryId, subcategory: null, subcategoryDescription: '' },
                        name: normalizeText(item.nombre),
                        description: normalizeText(item.descripcion),
                        tags: (item.tags || []).map(normalizeText),
                        subcategory: '',
                        subcategoryDescription: ''
                    });
                });
            }
        }

        let searchTimeout = null;
        let currentResults = [];
        let activeIndex = -1;
        let isOpen = false;
        let suppressFocusOpen = false;

        function setStatus(message) {
            if (statusEl) statusEl.textContent = message || '';
        }

        function closeSearchPanel() {
            isOpen = false;
            searchResults.classList.remove('active');
            searchInput.setAttribute('aria-expanded', 'false');
            searchInput.removeAttribute('aria-activedescendant');
            activeIndex = -1;
            setActiveOption(-1);
        }

        function openSearchPanel() {
            isOpen = true;
            searchResults.classList.add('active');
            searchInput.setAttribute('aria-expanded', 'true');
        }

        function resetSearch(options) {
            const opts = options || {};
            clearTimeout(searchTimeout);
            searchTimeout = null;
            searchInput.value = '';
            clearButton.style.display = 'none';
            resultsList.innerHTML = '';
            emptyState.innerHTML = '';
            emptyState.hidden = true;
            resultsList.hidden = true;
            currentResults = [];
            activeIndex = -1;
            setStatus('');
            closeSearchPanel();
            if (opts.focus) searchInput.focus();
        }

        function setActiveOption(index) {
            const options = resultsList.querySelectorAll('[role="option"]');
            activeIndex = index;
            options.forEach((option, i) => {
                const isActive = i === activeIndex;
                option.classList.toggle('is-active', isActive);
                option.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
            if (activeIndex >= 0 && options[activeIndex]) {
                searchInput.setAttribute('aria-activedescendant', options[activeIndex].id);
                options[activeIndex].scrollIntoView({ block: 'nearest' });
            } else {
                searchInput.removeAttribute('aria-activedescendant');
            }
        }

        // Puntúa un plato: primero nombre (exacto, prefijo, parcial), después
        // descripción, tags y por último la subcategoría. Las categorías van al final.
        function scoreItem(entry, query) {
            if (entry.name === query) return 100;
            if (entry.name.startsWith(query)) return 90;
            if (entry.name.includes(query)) return 80;
            if (entry.name.split(' ').some(word => word.startsWith(query))) return 75;
            if (entry.description.includes(query)) return 55;
            if (entry.tags.some(tag => tag.includes(query))) return 45;
            if (entry.subcategory.includes(query)) return 40;
            if (entry.subcategoryDescription.includes(query)) return 30;
            return 0;
        }

        function performSearch(query) {
            const raw = query.trim();
            resultsList.innerHTML = '';
            emptyState.innerHTML = '';
            emptyState.hidden = true;
            resultsList.hidden = false;
            currentResults = [];
            activeIndex = -1;
            searchInput.removeAttribute('aria-activedescendant');

            if (!raw) {
                resetSearch();
                return;
            }

            const normalizedQuery = normalizeText(raw);
            if (normalizedQuery.length < MIN_QUERY_LENGTH) {
                resultsList.hidden = true;
                emptyState.hidden = false;
                emptyState.innerHTML = `<p class="search-message">Escribe al menos ${MIN_QUERY_LENGTH} letras para buscar.</p>`;
                setStatus(`Escribe al menos ${MIN_QUERY_LENGTH} letras para buscar.`);
                openSearchPanel();
                return;
            }

            const itemHits = [];
            searchIndex.forEach(entry => {
                const score = scoreItem(entry, normalizedQuery);
                if (score > 0) itemHits.push({ type: 'item', ...entry.item, score });
            });
            itemHits.sort((a, b) => b.score - a.score || a.nombre.localeCompare(b.nombre, 'es'));

            const categoryHits = [];
            Object.keys(normalizedCategoryNames).forEach(categoryId => {
                const matches = normalizedCategoryNames[categoryId].some(term => term.includes(normalizedQuery));
                if (matches) {
                    categoryHits.push({
                        type: 'category',
                        id: categoryId,
                        name: categoryDisplayNames[categoryId] || categoryId,
                        description: categoryDescriptions[categoryId] || `Sección de ${categoryDisplayNames[categoryId] || categoryId}`,
                        score: 20
                    });
                }
            });

            currentResults = itemHits.concat(categoryHits);

            if (currentResults.length === 0) {
                resultsList.hidden = true;
                emptyState.hidden = false;
                emptyState.innerHTML = '<p class="search-message"></p><div class="search-suggestions"></div>';
                emptyState.querySelector('.search-message').textContent = `No encontramos «${raw}». Prueba sin tildes, con otra palabra o explora una categoría:`;
                const suggestions = emptyState.querySelector('.search-suggestions');
                Object.keys(categoryDisplayNames).forEach(categoryId => {
                    const button = document.createElement('button');
                    button.type = 'button';
                    button.className = 'search-suggestion';
                    button.textContent = categoryDisplayNames[categoryId];
                    button.addEventListener('click', () => {
                        resetSearch();
                        navigateToCategory(categoryId);
                    });
                    suggestions.appendChild(button);
                });
                setStatus('0 resultados');
                openSearchPanel();
                return;
            }

            resultsList.hidden = false;
            currentResults.forEach((result, index) => {
                const option = document.createElement('div');
                option.className = 'search-result-item';
                option.id = 'search-option-' + index;
                option.setAttribute('role', 'option');
                option.setAttribute('aria-selected', 'false');
                option.dataset.index = String(index);

                if (result.type === 'category') {
                    option.innerHTML = `
                        <div class="result-content">
                            <div class="result-category-badge">
                                <svg class="icon" aria-hidden="true"><use href="#i-carpeta"></use></svg>
                                <span>CATEGORÍA</span>
                            </div>
                            <h4>${escapeHtml(result.name)}</h4>
                            <p class="result-description">${escapeHtml(result.description)}</p>
                            <div class="result-meta">
                                <span class="result-category">Sección completa</span>
                            </div>
                        </div>
                        <span class="result-action" aria-hidden="true"><svg class="icon"><use href="#i-flecha"></use></svg></span>
                    `;
                } else {
                    const categoryLabel = result.subcategory || categoryDisplayNames[result.category] || result.category;
                    option.innerHTML = `
                        <div class="result-content">
                            <h4>${escapeHtml(result.nombre)}</h4>
                            ${result.descripcion ? `<p class="result-description">${escapeHtml(result.descripcion)}</p>` : ''}
                            ${result.subcategoryDescription ? `<p class="result-note">${escapeHtml(result.subcategoryDescription)}</p>` : ''}
                            <div class="result-meta">
                                <span class="result-price">${Utils.formatPrice(result.precio)}</span>
                                <span class="result-category">${escapeHtml(categoryLabel)}</span>
                            </div>
                        </div>
                        <span class="result-action" aria-hidden="true"><svg class="icon"><use href="#i-flecha"></use></svg></span>
                    `;
                }

                option.addEventListener('mousedown', (e) => e.preventDefault());
                option.addEventListener('click', () => navigateToSearchResult(result));
                resultsList.appendChild(option);
            });

            setStatus(`${currentResults.length} ${currentResults.length === 1 ? 'resultado' : 'resultados'}`);
            openSearchPanel();
            setActiveOption(-1);
        }

        // Función para navegar a un resultado (categoría o item)
        function navigateToSearchResult(result) {
            resetSearch();

            if (result.type === 'category') {
                navigateToCategory(result.id);

                setTimeout(() => {
                    const categorySection = document.getElementById(result.id);
                    if (categorySection) {
                        categorySection.classList.add('highlighted');
                        categorySection.scrollIntoView({
                            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                            block: 'start'
                        });
                        setTimeout(() => categorySection.classList.remove('highlighted'), 3000);
                    }
                }, 300);
            } else {
                navigateToCategory(result.category);

                setTimeout(() => {
                    const categorySection = document.getElementById(result.category);
                    if (!categorySection) return;
                    const itemElement = categorySection.querySelector(`[data-item-id="${result.id}"]`);
                    if (!itemElement) return;
                    itemElement.classList.add('highlighted');
                    itemElement.scrollIntoView({
                        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                        block: 'center'
                    });
                    setTimeout(() => itemElement.classList.remove('highlighted'), 3000);
                }, 500);
            }
        }

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value;

            if (query.trim()) {
                clearButton.style.display = 'flex';
            } else {
                clearButton.style.display = 'none';
                resetSearch();
                return;
            }

            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchTimeout = null;
                performSearch(query);
            }, 250);
        });

        searchInput.addEventListener('focus', () => {
            if (suppressFocusOpen) return;
            if (searchInput.value.trim() && !isOpen) performSearch(searchInput.value);
        });

        document.addEventListener('click', (e) => {
            if (!headerSearch.contains(e.target)) closeSearchPanel();
        });

        clearButton.addEventListener('click', () => {
            resetSearch({ focus: true });
        });

        // Un solo listener cubre input, botón de limpiar y cualquier control del buscador.
        headerSearch.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                closeSearchPanel();
                suppressFocusOpen = true;
                searchInput.focus();
                setTimeout(() => { suppressFocusOpen = false; }, 0);
                return;
            }

            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (!searchInput.value.trim()) return;
                e.preventDefault();
                if (searchTimeout) {
                    clearTimeout(searchTimeout);
                    searchTimeout = null;
                    performSearch(searchInput.value);
                } else if (!isOpen) {
                    performSearch(searchInput.value);
                }
                if (!currentResults.length) return;
                if (e.key === 'ArrowDown') {
                    setActiveOption(activeIndex < 0 ? 0 : (activeIndex + 1) % currentResults.length);
                } else {
                    setActiveOption(activeIndex < 0 ? currentResults.length - 1 : (activeIndex - 1 + currentResults.length) % currentResults.length);
                }
                return;
            }

            if (e.key === 'Enter' && searchInput.value.trim()) {
                e.preventDefault();
                if (searchTimeout) {
                    clearTimeout(searchTimeout);
                    searchTimeout = null;
                    performSearch(searchInput.value);
                } else if (currentResults.length === 0) {
                    performSearch(searchInput.value);
                }
                const chosen = currentResults[activeIndex >= 0 ? activeIndex : 0];
                if (chosen) navigateToSearchResult(chosen);
            }
        });

        headerSearch.addEventListener('focusout', () => {
            setTimeout(() => {
                if (!headerSearch.contains(document.activeElement)) closeSearchPanel();
            }, 0);
        });

        Utils.log('Buscador configurado exitosamente');
    }

    // Inicializa la aplicación
    async function init() {
        try {
            Utils.log('Inicializando aplicación...');
            
            // Crear destellos dorados en la pantalla de carga
            createGoldenSparkles();
            
            // Crear partículas flotantes
            createParticles();
            
            // Crear notas musicales flotantes
            createFloatingMusicNotes();
            
            // Inicializar DOM
            initDOM();
            addBackToTopLinks();
            setupScrollSpy();

            syncLayoutMetrics();
            const header = document.querySelector('.main-header');
            const subnav = document.querySelector('.menu-subnav');
            if (window.ResizeObserver) {
                const metricsObserver = new ResizeObserver(syncLayoutMetrics);
                if (header) metricsObserver.observe(header);
                if (subnav) metricsObserver.observe(subnav);
            }
            window.addEventListener('resize', syncLayoutMetrics);
            
            // Cargar datos
            await loadMenuData();
            
            // Configurar eventos
            setupEventListeners();
            
            // Configurar buscador
            setupSearch();
            
            // Cargar todas las categorías
            loadAllCategories();
            
            Utils.log('Aplicación inicializada exitosamente');
        } catch (error) {
            Utils.handleError(error, 'init');
        }
    }

    // Inicialización cuando el DOM esté listo
    document.addEventListener('DOMContentLoaded', function() {
        // Esperar a que termine la animación de bienvenida
        setTimeout(() => {
            init();
        }, 1500);
    });

    // Exponer para debugging
    window.OyeBonitaApp = {
        init: init,
        navigateToCategory: navigateToCategory,
        getItemsByCategory: getItemsByCategory,
        loadAllCategories: loadAllCategories,
        normalizeText: normalizeText
    };
})();
