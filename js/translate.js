/* ============================================
   Loving Homes - Translation System
   Supports: English, Traditional Chinese, Arabic (RTL)
   ============================================ */

(function () {
    'use strict';

    /* ---------- Translation Dictionaries ---------- */
    var translations = {
        en: {
            /* Shared header / nav */
            tagline: "Where Your Dog Feels at Home",
            nav_home: "Home",
            nav_services: "Services",
            nav_packages: "Packages",
            nav_contact: "Contact",
            header_hours: 'Open Daily: 9am - 6pm | <a href="contact.html">Contact Us</a>',

            /* Home – Hero */
            hero_title: "Premium Dog Boarding in Hong Kong",
            hero_subtitle: "Certified care, 24/7 supervision, and luxury facilities for your beloved pet",
            hero_cta_book: "Book a Stay",
            hero_cta_learn: "Learn More",

            /* Home – Why Choose Us */
            why_choose: "Why Choose Loving Homes?",
            cert_care: "Certified Care",
            cert_care_desc: "Licensed by HKSAR government. Our staff are certified in pet first aid and animal care.",
            supervision: "24/7 Supervision",
            supervision_desc: "Round-the-clock care ensures your pet is never alone. Professional staff always on duty.",
            premium_facilities: "Premium Facilities",
            premium_facilities_desc: "Luxury accommodations with climate control, orthopedic beds, and spacious play areas.",
            personal_attention: "Personalized Attention",
            personal_attention_desc: "Individual care plans tailored to your dog's needs, personality, and preferences.",

            /* Home – Services overview */
            our_services: "Our Services",
            services_intro: "Comprehensive care for your pet, from short stays to extended boarding",
            boarding: "Boarding",
            boarding_short: "Safe, comfortable overnight stays with daily exercise, meals, and personalized care.",
            daycare: "Daycare",
            daycare_short: "Supervised playtime and socialization for dogs while you're at work or away.",
            grooming: "Grooming",
            grooming_short: "Professional grooming services including baths, haircuts, nail trimming, and styling.",
            learn_more: "Learn More →",

            /* Home – Reviews */
            reviews_title: "What Our Clients Say",

            /* Home – CTA */
            cta_title: "Ready to Book Your Pet's Stay?",
            cta_desc: "Choose from our range of packages designed to meet every need and budget.",
            view_packages: "View Packages",
            contact_us: "Contact Us"
        },

        zh: {
            tagline: "讓您的愛犬如在家中",
            nav_home: "首頁",
            nav_services: "服務",
            nav_packages: "套餐",
            nav_contact: "聯絡我們",
            header_hours: '每日營業：上午9時至下午6時 | <a href="contact.html">聯絡我們</a>',

            hero_title: "香港頂級寵物寄宿服務",
            hero_subtitle: "專業認證照護、全天候監護及豪華設施，為您的愛犬提供最佳體驗",
            hero_cta_book: "立即預訂",
            hero_cta_learn: "了解更多",

            why_choose: "為何選擇 Loving Homes？",
            cert_care: "專業認證",
            cert_care_desc: "持有香港特區政府牌照，員工均持有寵物急救及動物護理認證。",
            supervision: "全天候監護",
            supervision_desc: "全日24小時專人照料，確保您的愛犬從不孤單。",
            premium_facilities: "頂級設施",
            premium_facilities_desc: "配備恆溫空調、骨科矯形床墊及寬敞遊樂區的豪華住宿。",
            personal_attention: "個性化關懷",
            personal_attention_desc: "根據每隻狗的需求、性格和喜好量身定制護理計劃。",

            our_services: "我們的服務",
            services_intro: "從短期寄宿到長期照護，為您的寵物提供全方位服務",
            boarding: "寄宿服務",
            boarding_short: "安全舒適的過夜住宿，包含每日運動、餐食及個性化照護。",
            daycare: "日間托管",
            daycare_short: "在您工作或外出時，為愛犬提供有監督的遊戲時間和社交活動。",
            grooming: "美容服務",
            grooming_short: "專業美容服務，包括沐浴、剪毛、修甲及造型。",
            learn_more: "了解更多 →",

            reviews_title: "客戶評價",

            cta_title: "準備好為您的寵物預訂了嗎？",
            cta_desc: "從我們的套餐中選擇，滿足各種需求和預算。",
            view_packages: "查看套餐",
            contact_us: "聯絡我們"
        },

        ar: {
            tagline: "حيث يشعر كلبك بأنه في المنزل",
            nav_home: "الرئيسية",
            nav_services: "الخدمات",
            nav_packages: "الباقات",
            nav_contact: "اتصل بنا",
            header_hours: 'مفتوح يومياً: ٩ صباحاً - ٦ مساءً | <a href="contact.html">اتصل بنا</a>',

            hero_title: "إقامة فاخرة للكلاب في هونغ كونغ",
            hero_subtitle: "رعاية معتمدة، إشراف على مدار الساعة، ومرافق فاخرة لحيوانك الأليف",
            hero_cta_book: "احجز إقامة",
            hero_cta_learn: "اعرف المزيد",

            why_choose: "لماذا تختار Loving Homes؟",
            cert_care: "رعاية معتمدة",
            cert_care_desc: "مرخصة من حكومة هونغ كونغ. موظفونا معتمدون في الإسعافات الأولية للحيوانات الأليفة.",
            supervision: "إشراف ٢٤/٧",
            supervision_desc: "رعاية على مدار الساعة تضمن أن حيوانك الأليف ليس وحيداً أبداً.",
            premium_facilities: "مرافق فاخرة",
            premium_facilities_desc: "إقامة فاخرة مع تحكم بالمناخ وأسرّة طبية ومناطق لعب واسعة.",
            personal_attention: "اهتمام شخصي",
            personal_attention_desc: "خطط رعاية فردية مصممة حسب احتياجات كلبك وشخصيته.",

            our_services: "خدماتنا",
            services_intro: "رعاية شاملة لحيوانك الأليف، من الإقامات القصيرة إلى الإقامات الطويلة",
            boarding: "الإقامة",
            boarding_short: "إقامات ليلية آمنة ومريحة مع تمارين يومية ووجبات ورعاية شخصية.",
            daycare: "الرعاية النهارية",
            daycare_short: "وقت لعب تحت الإشراف والتنشئة الاجتماعية للكلاب أثناء عملك أو غيابك.",
            grooming: "العناية والتجميل",
            grooming_short: "خدمات تجميل احترافية تشمل الاستحمام وقص الشعر وتقليم الأظافر.",
            learn_more: "← اعرف المزيد",

            reviews_title: "ماذا يقول عملاؤنا",

            cta_title: "هل أنت مستعد لحجز إقامة حيوانك الأليف؟",
            cta_desc: "اختر من مجموعة باقاتنا المصممة لتلبية كل حاجة وميزانية.",
            view_packages: "عرض الباقات",
            contact_us: "اتصل بنا"
        }
    };

    /* ---------- State ---------- */
    var currentLang = 'en';

    /* ---------- Core Translation Function ---------- */
    function applyTranslation(lang) {
        var dict = translations[lang];
        if (!dict) return;

        currentLang = lang;

        // Translate every element that carries a data-translate attribute
        var elements = document.querySelectorAll('[data-translate]');
        for (var i = 0; i < elements.length; i++) {
            var key = elements[i].getAttribute('data-translate');
            if (dict[key] !== undefined) {
                elements[i].innerHTML = dict[key];
            }
        }

        // Handle RTL / LTR direction
        var htmlEl = document.documentElement;
        if (lang === 'ar') {
            htmlEl.setAttribute('dir', 'rtl');
            htmlEl.setAttribute('lang', 'ar');
        } else if (lang === 'zh') {
            htmlEl.setAttribute('dir', 'ltr');
            htmlEl.setAttribute('lang', 'zh-Hant');
        } else {
            htmlEl.setAttribute('dir', 'ltr');
            htmlEl.setAttribute('lang', 'en');
        }

        // Update active state on language buttons
        var langBtns = document.querySelectorAll('.lang-btn');
        for (var j = 0; j < langBtns.length; j++) {
            if (langBtns[j].getAttribute('data-lang') === lang) {
                langBtns[j].classList.add('active');
            } else {
                langBtns[j].classList.remove('active');
            }
        }

        // Persist choice
        try {
            localStorage.setItem('lh_lang', lang);
        } catch (e) {
            // localStorage may be unavailable
        }
    }

    /* ---------- Initialisation ---------- */
    function init() {
        // Bind click handlers on every language button
        var langBtns = document.querySelectorAll('.lang-btn');
        for (var i = 0; i < langBtns.length; i++) {
            langBtns[i].addEventListener('click', function () {
                var lang = this.getAttribute('data-lang');
                if (lang) {
                    applyTranslation(lang);
                }
            });
        }

        // Font-size toggle (accessibility bar)
        var fontToggle = document.getElementById('font-size-toggle');
        if (fontToggle) {
            var enlarged = false;
            fontToggle.addEventListener('click', function () {
                enlarged = !enlarged;
                document.documentElement.style.fontSize = enlarged ? '20px' : '';
                fontToggle.textContent = enlarged ? 'A− Reset Size' : 'A+ Text Size';
                fontToggle.classList.toggle('active', enlarged);
            });
        }

        // Restore saved language preference
        try {
            var saved = localStorage.getItem('lh_lang');
            if (saved && translations[saved]) {
                applyTranslation(saved);
            }
        } catch (e) {
            // localStorage may be unavailable
        }
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
