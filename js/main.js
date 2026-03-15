/* ============================================
   Loving Homes - Main JavaScript
   Minimal JavaScript for Navigation & Forms
   ============================================ */

(function() {
    'use strict';

    // Mobile Navigation Toggle
    const initMobileNavigation = function() {
        const menuToggle = document.querySelector('.mobile-menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        const overlay = document.createElement('div');
        overlay.className = 'mobile-menu-overlay';
        document.body.appendChild(overlay);

        if (!menuToggle || !navMenu) return;

        const toggleMenu = function() {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.style.overflow = isExpanded ? '' : 'hidden';
        };

        menuToggle.addEventListener('click', toggleMenu);
        
        overlay.addEventListener('click', function() {
            menuToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close menu when clicking nav links
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                menuToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });

        // Close menu on Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                menuToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    };

    // Back to Top Button
    const initBackToTop = function() {
        const backToTopBtn = document.querySelector('.back-to-top');
        if (!backToTopBtn) return;

        const showButton = function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'flex';
            } else {
                backToTopBtn.style.display = 'none';
            }
        };

        window.addEventListener('scroll', showButton);

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Keyboard accessibility
        backToTopBtn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    };

    // Form Validation
    const initFormValidation = function() {
        const contactForm = document.getElementById('contact-form');
        if (!contactForm) return;

        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');
        const submitBtn = document.getElementById('submit-btn');
        const quickQuestionCheckbox = document.getElementById('quick-question');
        const formTypeSelect = document.getElementById('form-type');

        // Quick question toggle
        if (formTypeSelect) {
            formTypeSelect.addEventListener('change', function() {
                const quickQuestionToggle = document.getElementById('quick-question-toggle');
                if (this.value === 'quick' && quickQuestionToggle) {
                    quickQuestionToggle.style.display = 'block';
                } else if (quickQuestionToggle) {
                    quickQuestionToggle.style.display = 'none';
                }
            });
        }

        // Simplify form for quick questions
        if (quickQuestionCheckbox) {
            quickQuestionCheckbox.addEventListener('change', function() {
                const phoneGroup = document.getElementById('phone-group');
                const serviceGroup = document.getElementById('service-group');
                const contactMethodGroup = document.getElementById('contact-method-group');
                const contactTimeGroup = document.getElementById('contact-time-group');

                if (this.checked) {
                    if (phoneGroup) phoneGroup.style.display = 'none';
                    if (serviceGroup) serviceGroup.style.display = 'none';
                    if (contactMethodGroup) contactMethodGroup.style.display = 'none';
                    if (contactTimeGroup) contactTimeGroup.style.display = 'none';
                } else {
                    if (phoneGroup) phoneGroup.style.display = 'block';
                    if (serviceGroup) serviceGroup.style.display = 'block';
                    if (contactMethodGroup) contactMethodGroup.style.display = 'block';
                    if (contactTimeGroup) contactTimeGroup.style.display = 'block';
                }
            });
        }

        // Validation functions
        const showError = function(input, message) {
            const errorElement = document.getElementById(input.id + '-error');
            if (errorElement) {
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
            input.setAttribute('aria-invalid', 'true');
            input.classList.add('error');
        };

        const clearError = function(input) {
            const errorElement = document.getElementById(input.id + '-error');
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            }
            input.setAttribute('aria-invalid', 'false');
            input.classList.remove('error');
        };

        const validateName = function() {
            const value = nameInput.value.trim();
            if (value === '') {
                showError(nameInput, 'Name is required');
                return false;
            }
            if (value.length < 2) {
                showError(nameInput, 'Name must be at least 2 characters');
                return false;
            }
            clearError(nameInput);
            return true;
        };

        const validateEmail = function() {
            const value = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (value === '') {
                showError(emailInput, 'Email is required');
                return false;
            }
            if (!emailRegex.test(value)) {
                showError(emailInput, 'Please enter a valid email address');
                return false;
            }
            clearError(emailInput);
            return true;
        };

        const validatePhone = function() {
            if (!phoneInput || !phoneInput.value.trim()) {
                return true; // Phone is optional
            }
            const value = phoneInput.value.trim();
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            
            if (value && !phoneRegex.test(value)) {
                showError(phoneInput, 'Please enter a valid phone number');
                return false;
            }
            clearError(phoneInput);
            return true;
        };

        const validateMessage = function() {
            const value = messageInput.value.trim();
            if (value === '') {
                showError(messageInput, 'Message is required');
                return false;
            }
            if (value.length < 10) {
                showError(messageInput, 'Message must be at least 10 characters');
                return false;
            }
            clearError(messageInput);
            return true;
        };

        // Real-time validation
        nameInput.addEventListener('blur', validateName);
        nameInput.addEventListener('input', function() {
            if (nameInput.classList.contains('error')) {
                validateName();
            }
        });

        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('input', function() {
            if (emailInput.classList.contains('error')) {
                validateEmail();
            }
        });

        if (phoneInput) {
            phoneInput.addEventListener('blur', validatePhone);
            phoneInput.addEventListener('input', function() {
                if (phoneInput.classList.contains('error')) {
                    validatePhone();
                }
            });
        }

        messageInput.addEventListener('blur', validateMessage);
        messageInput.addEventListener('input', function() {
            if (messageInput.classList.contains('error')) {
                validateMessage();
            }
        });

        // Form submission
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isPhoneValid = validatePhone();
            const isMessageValid = validateMessage();

            if (!isNameValid || !isEmailValid || !isPhoneValid || !isMessageValid) {
                // Focus first error field
                const firstError = contactForm.querySelector('.error');
                if (firstError) {
                    firstError.focus();
                }
                return;
            }

            // Prevent double submission
            if (submitBtn.disabled) {
                return;
            }

            // Disable submit button and show loading state
            submitBtn.disabled = true;
            const btnText = submitBtn.querySelector('.btn-text');
            const btnLoading = submitBtn.querySelector('.btn-loading');
            if (btnText) btnText.style.display = 'none';
            if (btnLoading) btnLoading.style.display = 'inline';

            // Simulate form submission (in production, this would be an actual form submission)
            setTimeout(function() {
                // Redirect to thank you page
                window.location.href = 'thankyou.html';
            }, 1000);
        });
    };

    // Navigation Sliding Pill Indicator
    const initNavSlider = function() {
        const navMenu = document.querySelector('.nav-menu');
        if (!navMenu) return;

        // Only run on desktop (when nav is visible as a row)
        var slider = null;

        var createSlider = function() {
            if (slider) return;
            slider = document.createElement('div');
            slider.className = 'nav-slider';
            navMenu.appendChild(slider);
        };

        var removeSlider = function() {
            if (slider && slider.parentNode) {
                slider.parentNode.removeChild(slider);
                slider = null;
            }
        };

        // Mark only the link that currently has the pill behind it as white
        var setPillActive = function(link) {
            navMenu.querySelectorAll('a.nav-pill-active').forEach(function(el) {
                el.classList.remove('nav-pill-active');
            });
            if (link) {
                link.classList.add('nav-pill-active');
            }
        };

        var positionSlider = function(target) {
            if (!slider || !target) return;
            var menuRect = navMenu.getBoundingClientRect();
            var targetRect = target.getBoundingClientRect();
            slider.style.width = targetRect.width + 'px';
            slider.style.height = targetRect.height + 'px';
            slider.style.top = (targetRect.top - menuRect.top) + 'px';
            slider.style.left = (targetRect.left - menuRect.left) + 'px';
            setPillActive(target);
        };

        var activeLink = navMenu.querySelector('a[aria-current="page"]');

        var setup = function() {
            // Check if nav is in desktop mode (row layout)
            var isDesktop = window.getComputedStyle(navMenu).flexDirection === 'row';
            if (isDesktop) {
                createSlider();
                if (activeLink) {
                    positionSlider(activeLink);
                } else {
                    slider.style.width = '0';
                }
            } else {
                removeSlider();
                // Remove pill-active class on mobile
                navMenu.querySelectorAll('a.nav-pill-active').forEach(function(el) {
                    el.classList.remove('nav-pill-active');
                });
            }
        };

        // Hover effect: slide pill to hovered link, return to active on leave
        var navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(function(link) {
            link.addEventListener('mouseenter', function() {
                if (slider) {
                    positionSlider(link);
                }
            });
            link.addEventListener('mouseleave', function() {
                if (slider && activeLink) {
                    positionSlider(activeLink);
                }
            });
        });

        setup();
        window.addEventListener('resize', setup);
    };

    // Language Toggle Sliding Pill Indicator
    const initLangSlider = function() {
        var langToggle = document.querySelector('.language-toggle');
        if (!langToggle) return;

        var slider = document.createElement('div');
        slider.className = 'lang-slider';
        langToggle.appendChild(slider);

        // Guard flag to prevent MutationObserver infinite loop
        var updating = false;

        var setPillActive = function(btn) {
            updating = true;
            langToggle.querySelectorAll('.lang-btn.lang-pill-active').forEach(function(el) {
                el.classList.remove('lang-pill-active');
            });
            if (btn) {
                btn.classList.add('lang-pill-active');
            }
            // Release flag after current microtask so observer ignores our own changes
            Promise.resolve().then(function() { updating = false; });
        };

        var positionSlider = function(target) {
            if (!target) return;
            var parentRect = langToggle.getBoundingClientRect();
            var targetRect = target.getBoundingClientRect();
            slider.style.width = targetRect.width + 'px';
            slider.style.height = targetRect.height + 'px';
            slider.style.top = (targetRect.top - parentRect.top) + 'px';
            slider.style.left = (targetRect.left - parentRect.left) + 'px';
            setPillActive(target);
        };

        // Position on the currently active language button
        var activeBtn = langToggle.querySelector('.lang-btn.active');
        if (activeBtn) {
            positionSlider(activeBtn);
        }

        // Hover: slide pill to hovered button, return to active on leave
        var langBtns = langToggle.querySelectorAll('.lang-btn');
        langBtns.forEach(function(btn) {
            btn.addEventListener('mouseenter', function() {
                positionSlider(btn);
            });
            btn.addEventListener('mouseleave', function() {
                var current = langToggle.querySelector('.lang-btn.active');
                if (current) {
                    positionSlider(current);
                }
            });
        });

        // When a language is clicked, update the slider to the new active button
        // (translate.js toggles the .active class, so we observe that)
        var observer = new MutationObserver(function() {
            if (updating) return; // skip changes we made ourselves
            var current = langToggle.querySelector('.lang-btn.active');
            if (current) {
                positionSlider(current);
            }
        });
        langBtns.forEach(function(btn) {
            observer.observe(btn, { attributes: true, attributeFilter: ['class'] });
        });

        window.addEventListener('resize', function() {
            var current = langToggle.querySelector('.lang-btn.active');
            if (current) {
                positionSlider(current);
            }
        });
    };

    // Smooth scroll for anchor links
    const initSmoothScroll = function() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href === '#' || href === '#main-content') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    };

    // Initialize all functionality when DOM is ready
    const init = function() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function() {
                initMobileNavigation();
                initBackToTop();
                initFormValidation();
                initSmoothScroll();
                initNavSlider();
                initLangSlider();
            });
        } else {
            initMobileNavigation();
            initBackToTop();
            initFormValidation();
            initSmoothScroll();
            initNavSlider();
            initLangSlider();
        }
    };

    init();
})();
