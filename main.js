/* Enhanced main.js 
   - Sticky navbar, Hero slider, Menu filtering
   - Integrated: Side Cart Logic & Language/Theme persistence
*/

document.addEventListener('DOMContentLoaded', function () {

    // --- 1. مصفوفة السلة (Cart Array) ---
    // نحاول جلب السلة من localStorage إذا كانت موجودة لضمان عدم ضياعها عند التنقل
    let cart = JSON.parse(localStorage.getItem('temp_cart')) || [];

    /* --- Sticky navbar --- */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const headerEl = document.querySelector('header');
        let stickyPoint = navbar.offsetTop;

        function updateStickyPoint() { stickyPoint = navbar.offsetTop; }
        function makeNavbarSticky() {
            if (window.scrollY >= stickyPoint) {
                navbar.classList.add('sticky');
                if (headerEl) headerEl.style.paddingTop = navbar.offsetHeight + 'px';
            } else {
                navbar.classList.remove('sticky');
                if (headerEl) headerEl.style.paddingTop = '';
            }
        }
        window.addEventListener('scroll', makeNavbarSticky);
        window.addEventListener('resize', () => { updateStickyPoint(); makeNavbarSticky(); });
        makeNavbarSticky();
    }

    /* --- Active nav links --- */
    const navLinks = document.querySelectorAll('.navbar .nav-links a');
    const sections = document.querySelectorAll('section[id]');

    function removeActiveClass() { navLinks.forEach(link => link.classList.remove('active')); }

    const menuGrid = document.querySelector('.menu-items-grid');
    const prevArrowButton = document.querySelector('.nav-arrow.prev-arrow');
    const nextArrowButton = document.querySelector('.nav-arrow.next-arrow');

    function scrollMenuGrid(direction) {
        if (!menuGrid) return;
        const scrollDistance = Math.max(menuGrid.clientWidth * 0.8, 320);
        menuGrid.scrollBy({
            left: direction * scrollDistance,
            behavior: 'smooth',
        });
    }

    prevArrowButton?.addEventListener('click', () => scrollMenuGrid(-1));
    nextArrowButton?.addEventListener('click', () => scrollMenuGrid(1));

    function highlightNavLinkOnScroll() {
        let currentActiveSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - (navbar ? navbar.offsetHeight : 0) - 100;
            if (window.scrollY >= sectionTop) currentActiveSectionId = section.id;
        });
        removeActiveClass();
        if (currentActiveSectionId) {
            const activeLink = document.querySelector(`.navbar .nav-links a[href="#${currentActiveSectionId}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    }
    window.addEventListener('scroll', highlightNavLinkOnScroll);

    /* --- وظائف السلة المحدثة (The Core Logic) --- */
    function addToCart(item) {
        const existingItem = cart.find(c => c.id === item.id);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        saveCartAndRefresh();
    }

    function saveCartAndRefresh() {
        localStorage.setItem('temp_cart', JSON.stringify(cart));
        updateCartUI();
    }

    function updateCartUI() {
        const cartBadge = document.querySelector('.cart-count-badge'); // الدائرة الحمراء على الأيقونة
        const sideCartTotal = document.querySelector('.side-cart-total');

        let totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        let totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (cartBadge) {
            cartBadge.textContent = totalItems;
            cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
        }
        if (sideCartTotal) {
            sideCartTotal.textContent = totalPrice.toFixed(2) + " د.ت";
        }
    }

    // زر السلة العائم للانتقال لصفحة الدفع
    const floatingCartBtn = document.querySelector('.floating-cart-btn');
    if (floatingCartBtn) {
        floatingCartBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("السلة فارغة حالياً");
                return;
            }
            window.location.href = 'checkout.html';
        });
    }

    /* --- Render menu items --- */
    function renderMenuItems() {
        if (!window.MENU_DATA) return;
        const grid = document.querySelector('.menu-items-grid');
        if (!grid) return;
        grid.innerHTML = '';

        window.MENU_DATA.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'menu-item-card';
            card.dataset.category = (item.category || '').toString().trim();
            card.dataset.id = item.id || idx;

            card.innerHTML = `
                ${item.popular ? `<div class="badge-popular">الأكثر طلباً</div>` : ''}
                <div class="item-image-container">
                    <img src="${item.image}" alt="${item.title}" class="item-image" loading="lazy">
                </div>
                <div class="item-details">
                    <span class="item-rating">${item.rating} <i class="fas fa-star"></i></span>
                    <div class="item-header">
                        <h5 class="item-title">${item.title}</h5>
                    </div>
                    <p class="item-description">${item.description}</p>
                    <div class="price-actions">
                        <h5 class="item-price">${item.price}</h5>
                        
                    </div>
<div class="item-actions">
                            <button class="btn btn-add-to-cart">أضف للطلب</button>
                        </div>                </div>`;

            card.querySelector('.btn-add-to-cart').addEventListener('click', () => {
                addToCart({
                    id: card.dataset.id,
                    name: item.title,
                    price: parseFloat(item.price)
                });
            });
            grid.appendChild(card);
        });
        updateItemsCount();
    }

    /* --- Hero slider --- */
    const slides = document.querySelectorAll('.slider-container .slide');
    if (slides.length > 0) {
        let slideIndex = 0;
        let slideInterval = setInterval(() => {
            slideIndex = (slideIndex + 1) % slides.length;
            showSlide(slideIndex);
        }, 4000);

        function showSlide(i) {
            slides.forEach((s, idx) => s.classList.toggle('active-slide', idx === i));
            const dots = document.querySelectorAll('.slider-dot');
            dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
        }

        const dotsContainer = document.querySelector('.slider-dots');
        if (dotsContainer) {
            slides.forEach((_, idx) => {
                const d = document.createElement('button');
                d.className = 'slider-dot';
                d.onclick = () => { slideIndex = idx; showSlide(idx); };
                dotsContainer.appendChild(d);
            });
            showSlide(0);
        }
    }

    /* --- Filtering & Search --- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.querySelector('.search-bar input');

    function filterAndSearch() {
        const term = (searchInput?.value || '').trim().toLowerCase();
        const activeCat = document.querySelector('.filter-btn.active')?.dataset.category || 'all';
        let visibleCount = 0;

        document.querySelectorAll('.menu-item-card').forEach(card => {
            const matchesCat = (activeCat === 'all') || (card.dataset.category === activeCat);
            const matchesSearch = card.querySelector('.item-title').textContent.toLowerCase().includes(term);
            const shouldShow = matchesCat && matchesSearch;
            card.style.display = shouldShow ? '' : 'none';
            if (shouldShow) visibleCount++;
        });
        updateItemsCount(visibleCount);
    }

    function updateItemsCount(count) {
        const countEl = document.querySelector('.menu-items-count-text');
        if (countEl) countEl.textContent = (count !== undefined ? count : document.querySelectorAll('.menu-item-card').length) + ' عنصر متاح';
    }

    filterBtns.forEach(btn => btn.addEventListener('click', function () {
        filterBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterAndSearch();
    }));
    if (searchInput) searchInput.addEventListener('input', filterAndSearch);

    /* --- Theme & Language --- */
    function applyTheme(theme) {
        document.documentElement.classList.toggle('dark-theme', theme === 'dark');
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
        localStorage.setItem('site_theme', theme);
    }
    document.getElementById('themeToggle')?.addEventListener('click', () => {
        applyTheme(document.documentElement.classList.contains('dark-theme') ? 'light' : 'dark');
    });

    function applyLanguage(lang) {
        if (window.I18n) window.I18n.setLanguage(lang);
        else {
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
        }
    }
    document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang)));

    // تشغيل القائمة والسلة فور التحميل
    renderMenuItems();
    updateCartUI();
    applyTheme(localStorage.getItem('site_theme') || 'light');
    applyLanguage(localStorage.getItem('site_lang') || 'ar');
});

document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.getElementById('whatsappContactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); // منع إرسال النموذج بالطريقة التقليدية

            // جلب القيم من الحقول
            const name = document.getElementById('contact-name').value.trim();
            const phone = document.getElementById('contact-phone').value.trim();
            const userMsg = document.getElementById('contact-message').value.trim();

            // تنسيق الرسالة
            let message = `*📩 رسالة تواصل جديدة* %0A`;
            message += `==========================%0A%0A`;
            message += `*👤 الاسم:* ${name}%0A`;
            message += `*📞 الهاتف:* ${phone}%0A%0A`;
            message += `*📝 الرسالة:*%0A${userMsg}%0A%0A`;
            message += `--------------------------%0A`;
            message += `_أرسلت عبر نموذج التواصل في الموقع_`;

            // رقم الواتساب الخاص بك
            const whatsappNumber = "21625943190";

            // فتح الرابط
            window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        });
    }
});
