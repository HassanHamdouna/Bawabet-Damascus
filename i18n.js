/* js/i18n.js
   Simple client-side translations for three languages (ar, en, fr).
   Usage: add data-i18n="key" to HTML elements. Call I18n.init() on load.
*/
(function (window) {
    const TRANSLATIONS = {
        ar: {
            "nav.home": "الرئيسية",
            "nav.menu": "القائمة",
            "nav.about": "من نحن",
            "nav.gallery": "خدماتنا",
            "nav.contact": "التواصل",
            "hero.subtitle": "تجربة طعام استثنائية",
            "hero.description": "تجمع بين الأصالة السورية والحداثة العصرية، لتستمتع بأشهى الأطباق.",
            "hero.btn_menu": "استكشف القائمة",
            "hero.btn_contact": "اتصل بنا",
            "story.title": "قصة النجاح",
            "story.description": "منذ أكثر من 15 عاماً ونحن نقدم أشهى الأطباق السورية الأصيلة بجودة عالمية ومعايير حديثة.",
            "story.feature.fast.title": "خدمة سريعة",
            "story.feature.fast.desc": "التزام بالمواعيد",
            "story.feature.team.title": "فريق محترف",
            "story.feature.team.desc": "طهاة خبراء",
            "story.feature.quality.title": "جودة مضمونة",
            "story.feature.quality.desc": "أفضل المكونات",
            "vision.title": "رؤيتنا",
            "vision.description": "أن نكون الوجهة الأولى لمحبي الطعام السوري الأصيل في تونس، وننشر ثقافة الضيافة الشامية العريقة.",
            "vision.stats.count": "1000+",
            "vision.stats.label": "عميل سعيد",
            "menu.title": "قائمة الطعام",
            "menu.description": "اكتشف تشكيلة واسعة من الأطباق السورية الأصيلة المحضرة بأجود المكونات.",
            "filter.all": "الكل",
            "filter.sandwiches": "السندويشات",
            "filter.salads": "سلطات",
            "filter.hot_appetizers": "مقبلات ساخنة",
            "filter.appetizers": "مقبلات",
            "filter.savory_pastries": "معجنات سواريه",
            "filter.meals": "الوجبات",
            "filter.rice_regular": "الوجبات بالرز العادي",
            "filter.rice_kabsah": "الوجبات بالرز الكبسة",
            "filter.family_skewers": "اطباق عائلية اسياخ",
            "filter.family_dishes": "اطباق عائلية",
            "filter.pizza": "بيتزا",
            "filter.pastries_pies": "معجنات فطائر",
            "filter.desserts": "الحلويات",
            "filter.fruits": "فواكه",
            "filter.imperator": "امبراطور",
            "filter.chocolate": "شوكولاتة",
            "filter.juices": "العصائر",
            "filter.drinks": "المشروبات",
            "menu.items.info": "يوجد أكثر من ٨ أصناف في كل قسم تقريباً",
            "menu.search.placeholder": "ابحث عن طبق",
            "menu.order.hint": "إضافة الطلب يتم عبر واتساب",
            "services.title": "خدماتنا للمناسبات",
            "services.description": "نجعل من مناسباتكم ذكرى لا تُنسى مع أشهى الموائد الشامية الأصيلة.",
            "services.weddings.title": "بوفيه الأعراس والمناسبات",
            "services.weddings.desc": "نقدم أرقى تشكيلة من المشاوي والمقبلات لليلة العمر، مع خدمة فندقية تليق بضيوفكم.",
            "services.parties.title": "أعياد الميلاد والحفلات",
            "services.parties.desc": "نوفر لكم الأجواء الدمشقية والمنيو المخصص للاحتفال بمناسباتكم العائلية الخاصة.",
            "services.feasts.title": "الولائم والمناسف الخاصة",
            "services.feasts.desc": "مناسف لحم ودجاج فخمة مزينة بالمكسرات، تُحضر على الطريقة الأصلية للعزومات الكبيرة.",
            "services.catering.title": "تجهيز الحفلات الخارجية",
            "services.catering.desc": "نأتي إليكم أينما كنتم مع خدمة التموين الكاملة (Catering) للمنازل ومقار العمل.",
            "contact.email.label": "البريد الإلكتروني",
            "contact.address.label": "العنوان",
            "contact.address.label2": "118 شارع البيئة، بجانب معهد الزهراء – بن عروس، تونس",
            "contact.description": "نحن هنا لخدمتكم وتلبية جميع استفساراتكم",
            "contact.phone.label": "الهاتف",
            "contact.map.prompt": "افتح في خرائط Google:",
            "contact.map.link": "عرض الموقع الكامل",
            "contact.form.name": "الاسم",
            "contact.form.phone": "رقم الهاتف",
            "contact.form.message": "رسالتك أو استفسارك هنا...",
            "contact.form.button": "إرسال عبر واتساب",
            "footer.subtitle": "تجربة طعام سورية أصيلة",
            "footer.copyright": "© 2026 Bawabet Damascus. جميع الحقوق محفوظة.",
            "contact.title": "تواصل معنا",
            "checkout.title": "مراجعة طلبك",
            "checkout.name": "الاسم الكامل",
            "checkout.phone": "رقم الهاتف",
            "checkout.type": "طريقة الاستلام",
            "checkout.pickup": "استلام من المطعم",
            "checkout.delivery": "توصيل للمنزل",
            "checkout.notes": "ملاحظات إضافية",
            "checkout.total": "الإجمالي النهائي",
            "checkout.send": "تأكيد وإرسال عبر واتساب"
        },
        en: {
            "nav.home": "Home",
            "nav.menu": "Menu",
            "nav.about": "About",
            "nav.gallery": "Our Services",
            "nav.contact": "Contact",
            "hero.subtitle": "An exceptional dining experience",
            "hero.description": "Combining Syrian authenticity with modern flair for a memorable meal.",
            "hero.btn_menu": "Explore Menu",
            "hero.btn_contact": "Contact Us",
            "story.title": "Our Story",
            "story.description": "For over 15 years we have served the most authentic Syrian dishes with world-class quality and modern standards.",
            "story.feature.fast.title": "Fast Service",
            "story.feature.fast.desc": "Always on schedule",
            "story.feature.team.title": "Professional Team",
            "story.feature.team.desc": "Expert chefs",
            "story.feature.quality.title": "Guaranteed Quality",
            "story.feature.quality.desc": "Top-tier ingredients",
            "vision.title": "Our Vision",
            "vision.description": "To be the first destination for lovers of authentic Syrian cuisine in Tunisia and share the spirit of Damascene hospitality.",
            "vision.stats.count": "1000+",
            "vision.stats.label": "Happy Customers",
            "menu.title": "Food Menu",
            "menu.description": "Discover a wide selection of authentic Syrian dishes crafted with premium ingredients.",
            "filter.all": "All",
            "filter.sandwiches": "Sandwiches",
            "filter.salads": "Salads",
            "filter.hot_appetizers": "Hot Appetizers",
            "filter.appetizers": "Appetizers",
            "filter.savory_pastries": "Savory Pastries",
            "filter.meals": "Meals",
            "filter.rice_regular": "Regular Rice",
            "filter.rice_kabsah": "Kabsa Rice",
            "filter.family_skewers": "Family Skewers",
            "filter.family_dishes": "Family Platters",
            "filter.pizza": "Pizza",
            "filter.pastries_pies": "Pastries & Pies",
            "filter.desserts": "Desserts",
            "filter.fruits": "Fruits",
            "filter.imperator": "Imperator",
            "filter.chocolate": "Chocolate",
            "filter.juices": "Juices",
            "filter.drinks": "Beverages",
            "menu.items.info": "More than 8 dishes in every category.",
            "menu.search.placeholder": "Search for a dish",
            "menu.order.hint": "Order sent via WhatsApp",
            "services.title": "Event Services",
            "services.description": "We turn your events into unforgettable moments with authentic Syrian feasts.",
            "services.weddings.title": "Weddings & Events Buffet",
            "services.weddings.desc": "We provide the finest grills and appetizers for your big night with hotel-grade hospitality.",
            "services.parties.title": "Birthdays & Celebrations",
            "services.parties.desc": "We deliver Damascene vibes and curated menus for your private family gatherings.",
            "services.feasts.title": "Private Feasts & Mansaf",
            "services.feasts.desc": "Premium lamb and chicken mansaf dishes garnished with nuts, prepared the traditional way for large gatherings.",
            "services.catering.title": "Off-site Event Catering",
            "services.catering.desc": "We come to you with full catering services for homes and corporate locations.",
            "contact.email.label": "Email",
            "contact.address.label": "Address",
            "contact.address.label2": "118 Environment Street, next to Al-Zahraa Institute – Ben Arous, Tunisia",
            "contact.description": "We are here to serve you and answer all your inquiries",
            "contact.phone.label": "Phone",
            "contact.map.prompt": "Open in Google Maps:",
            "contact.map.link": "View full location",
            "contact.form.name": "Your name",
            "contact.form.phone": "Phone number",
            "contact.form.message": "Your message or inquiry here...",
            "contact.form.button": "Send via WhatsApp",
            "footer.subtitle": "Authentic Syrian dining experience",
            "footer.copyright": "© 2026 Bawabet Damascus. All rights reserved.",
            "contact.title": "Contact Us",
            "checkout.title": "Order Review",
            "checkout.name": "Full Name",
            "checkout.phone": "Phone Number",
            "checkout.type": "Order Type",
            "checkout.pickup": "Pickup from Restaurant",
            "checkout.delivery": "Home Delivery",
            "checkout.notes": "Additional Notes",
            "checkout.total": "Final Total",
            "checkout.send": "Confirm & Send via WhatsApp"
        },
        fr: {
            "nav.home": "Accueil",
            "nav.menu": "Menu",
            "nav.about": "À propos",
            "nav.gallery": "Nos services",
            "nav.contact": "Contact",
            "hero.subtitle": "Une expérience culinaire exceptionnelle",
            "hero.description": "Alliant l'authenticité syrienne au style moderne pour un repas mémorable.",
            "hero.btn_menu": "Découvrir le menu",
            "hero.btn_contact": "Contactez-nous",
            "story.title": "Notre histoire",
            "story.description": "Depuis plus de 15 ans, nous servons des plats syriens authentiques avec une qualité internationale.",
            "story.feature.fast.title": "Service rapide",
            "story.feature.fast.desc": "Toujours à l'heure",
            "story.feature.team.title": "Équipe professionnelle",
            "story.feature.team.desc": "Chefs experts",
            "story.feature.quality.title": "Qualité garantie",
            "story.feature.quality.desc": "Ingrédients premium",
            "vision.title": "Notre vision",
            "vision.description": "Être la destination préférée des amoureux de la cuisine syrienne en Tunisie et partager l'hospitalité damascène.",
            "vision.stats.count": "1000+",
            "vision.stats.label": "Clients satisfaits",
            "menu.title": "Carte des plats",
            "menu.description": "Découvrez une large sélection de spécialités syriennes préparées avec les meilleurs ingrédients.",
            "filter.all": "Tout",
            "filter.sandwiches": "Sandwichs",
            "filter.salads": "Salades",
            "filter.hot_appetizers": "Entrées chaudes",
            "filter.appetizers": "Entrées",
            "filter.savory_pastries": "Pâtisseries salées",
            "filter.meals": "Plats",
            "filter.rice_regular": "Riz classique",
            "filter.rice_kabsah": "Riz Kabsa",
            "filter.family_skewers": "Brochettes familiales",
            "filter.family_dishes": "Plats familiaux",
            "filter.pizza": "Pizza",
            "filter.pastries_pies": "Pâtisseries & tartes",
            "filter.desserts": "Desserts",
            "filter.fruits": "Fruits",
            "filter.imperator": "Imperator",
            "filter.chocolate": "Chocolat",
            "filter.juices": "Jus",
            "filter.drinks": "Boissons",
            "menu.items.info": "Plus de 8 plats dans chaque catégorie.",
            "menu.search.placeholder": "Recherchez un plat",
            "menu.order.hint": "Commande envoyée via WhatsApp",
            "services.title": "Services pour événements",
            "services.description": "Nous transformons vos événements en souvenirs mémorables avec des tables syriennes authentiques.",
            "services.weddings.title": "Buffet mariages & événements",
            "services.weddings.desc": "Nous offrons les meilleurs grillades et mezzés pour votre soirée, servis avec un savoir-faire hôtelier.",
            "services.parties.title": "Anniversaires & fêtes",
            "services.parties.desc": "Nous apportons l'ambiance damascène et des menus sur mesure pour vos réunions familiales privées.",
            "services.feasts.title": "Banquets & Mansaf privés",
            "services.feasts.desc": "Mansaf de viande et de poulet premium parsemé de fruits secs, préparé à la manière traditionnelle pour les grands rassemblements.",
            "services.catering.title": "Services de restauration externes",
            "services.catering.desc": "Nous venons à vous avec un service de catering complet pour les maisons et les entreprises.",
            "contact.email.label": "Courriel",
            "contact.address.label": "Adresse",
            "contact.address.label2": "118, rue de l'Environnement, à côté de l'Institut Al-Zahraa – Ben Arous, Tunisie",
            "contact.description": "Nous sommes là pour vous servir et répondre à toutes vos demandes",
            "contact.phone.label": "Téléphone",
            "contact.map.prompt": "Ouvrir dans Google Maps :",
            "contact.map.link": "Voir l'emplacement complet",
            "contact.form.name": "Votre nom",
            "contact.form.phone": "Numéro de téléphone",
            "contact.form.message": "Votre message ou question ici...",
            "contact.form.button": "Envoyer via WhatsApp",
            "footer.subtitle": "Expérience culinaire syrienne authentique",
            "footer.copyright": "© 2026 Bawabet Damascus. Tous droits réservés.",
            "contact.title": "Contactez-nous",
            "checkout.title": "Récapitulatif de votre commande",
            "checkout.name": "Nom complet",
            "checkout.phone": "Numéro de téléphone",
            "checkout.type": "Mode de réception",
            "checkout.pickup": "Retrait au restaurant",
            "checkout.delivery": "Livraison à domicile",
            "checkout.notes": "Notes additionnelles",
            "checkout.total": "Total final",
            "checkout.send": "Confirmer via WhatsApp"
        }
    };

    function applyTranslations(lang) {
        const nodes = document.querySelectorAll('[data-i18n]');
        nodes.forEach(node => {
            const key = node.getAttribute('data-i18n');
            const txt = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || null;
            if (txt !== null) {
                node.textContent = txt;
            }
        });

        const placeholderNodes = document.querySelectorAll('[data-i18n-placeholder]');
        placeholderNodes.forEach(node => {
            const key = node.getAttribute('data-i18n-placeholder');
            const txt = (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || null;
            if (txt !== null) {
                node.setAttribute('placeholder', txt);
            }
        });
        // set document language and direction
        if (lang === 'ar') {
            document.documentElement.lang = 'ar';
            document.documentElement.dir = 'rtl';
        } else {
            document.documentElement.lang = lang;
            document.documentElement.dir = 'ltr';
        }
    }

    function setLanguage(lang) {
        if (!TRANSLATIONS[lang]) return;
        localStorage.setItem('site_lang', lang);
        applyTranslations(lang);
        // update active state and accessibility attributes for buttons if present
        document.querySelectorAll('.lang-btn').forEach(b => {
            const isActive = b.dataset.lang === lang;
            b.classList.toggle('active', isActive);
            b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
    }

    function init() {
        const saved = localStorage.getItem('site_lang') || 'ar';
        applyTranslations(saved);
        // mark active button
        document.querySelectorAll('.lang-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.lang === saved);
            b.setAttribute('aria-pressed', b.dataset.lang === saved ? 'true' : 'false');
            b.addEventListener('click', (e) => {
                const lang = b.dataset.lang;
                setLanguage(lang);
            });
        });
    }

    window.I18n = { init, setLanguage, applyTranslations };

})(window);
