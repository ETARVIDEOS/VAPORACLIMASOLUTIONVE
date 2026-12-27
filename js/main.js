document.addEventListener('DOMContentLoaded', () => {
    const WHATSAPP_NUMBER = '584227777050';

    // Meta Pixel Events: AddToCart (CTAs al formulario / WhatsApp flotante) e InitiateCheckout (envío de formulario)
    window.trackAddToCart = function trackAddToCart(sourceLabel) {
        if (typeof window.fbq === 'function') {
            window.fbq('track', 'AddToCart', {
                content_name: 'Equipo VAPORA - Clima Solution Venezuela',
                content_category: 'Disipador Evaporativo',
                content_ids: ['equipo-vapora-120'],
                content_type: 'product',
                value: 120,
                currency: 'USD',
                cta_source: sourceLabel || 'cta_formulario'
            });
        }
    };

    window.trackLeadConversion = function trackLeadConversion(leadData) {
        if (typeof window.fbq === 'function') {
            window.fbq('track', 'InitiateCheckout', {
                content_name: 'Equipo VAPORA - Clima Solution Venezuela',
                content_category: leadData.interest || 'Equipo Vapora ($120)',
                content_ids: ['equipo-vapora-120'],
                content_type: 'product',
                num_items: 1,
                value: 120,
                currency: 'USD'
            });
        }
        if (typeof window.gtag === 'function') {
            window.gtag('event', 'begin_checkout', {
                event_category: 'vapora_landing',
                event_label: leadData.interest
            });
        }
    };

    // 1. Header Scrolled State + Active Nav Link
    const header = document.getElementById('main-header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const onScroll = () => {
        if (window.scrollY > 45) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        const scrollPos = window.scrollY + 140;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 2. Menú Móvil
    const mobileBtn = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    const closeMobileMenu = () => {
        if (!mobileBtn || !navMenu) return;
        mobileBtn.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    };

    if (mobileBtn && navMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        navLinks.forEach(link => link.addEventListener('click', closeMobileMenu));
    }

    // 2b. Toggle de sonido del Video del Hero
    const heroVideo = document.getElementById('hero-showcase-video');
    const soundToggleBtn = document.getElementById('hero-sound-toggle');
    if (heroVideo && soundToggleBtn) {
        soundToggleBtn.addEventListener('click', () => {
            heroVideo.muted = !heroVideo.muted;
            const iconEl = soundToggleBtn.querySelector('.sound-icon');
            const labelEl = soundToggleBtn.querySelector('.sound-label');
            if (!heroVideo.muted) {
                heroVideo.play().catch(() => {});
                soundToggleBtn.classList.add('is-unmuted');
                if (iconEl) iconEl.textContent = '🔊';
                if (labelEl) labelEl.textContent = 'Sonido activo';
            } else {
                soundToggleBtn.classList.remove('is-unmuted');
                if (iconEl) iconEl.textContent = '🔇';
                if (labelEl) labelEl.textContent = 'Activar sonido';
            }
        });
    }

    // 3. Efecto Typing Rotativo en el Hero (Estilo Referencia)
    const typingContainer = document.getElementById('typing-text');
    if (typingContainer) {
        const phrases = [
            'Evaporación 100% automática sin romper paredes.',
            'Adiós a los baldes y reclamos del condominio.',
            'Voltaje dual 110V / 220V • Hasta 1,5 litros por hora.'
        ];
        let phraseIdx = 0;
        let charIdx = 0;
        let deleting = false;

        const tick = () => {
            const current = phrases[phraseIdx];
            if (!deleting) {
                charIdx++;
                typingContainer.textContent = current.slice(0, charIdx);
                if (charIdx === current.length) {
                    deleting = true;
                    setTimeout(tick, 2200);
                    return;
                }
                setTimeout(tick, 48);
            } else {
                charIdx--;
                typingContainer.textContent = current.slice(0, charIdx);
                if (charIdx === 0) {
                    deleting = false;
                    phraseIdx = (phraseIdx + 1) % phrases.length;
                    setTimeout(tick, 350);
                    return;
                }
                setTimeout(tick, 24);
            }
        };
        setTimeout(tick, 500);
    }

    // 4. Animaciones Scroll Reveal (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });
    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Contadores Animados en Glass Stats
    const statNumbers = document.querySelectorAll('.stat-num');
    const statsContainer = document.querySelector('.glass-stats');
    let counted = false;

    if (statsContainer && statNumbers.length) {
        const countObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !counted) {
                counted = true;
                statNumbers.forEach(stat => {
                    const target = parseFloat(stat.getAttribute('data-count'));
                    const isDecimal = stat.getAttribute('data-decimal') === 'true';
                    const duration = 1600;
                    const startTime = performance.now();

                    const updateCounter = (now) => {
                        const progress = Math.min((now - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const value = target * eased;
                        stat.textContent = isDecimal ? value.toFixed(1) : Math.round(value);
                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            stat.textContent = isDecimal ? target.toFixed(1) : String(target);
                        }
                    };
                    requestAnimationFrame(updateCounter);
                });
            }
        }, { threshold: 0.4 });
        countObserver.observe(statsContainer);
    }

    // 6. Marquee Infinito (Clonación fluida)
    const marqueeTrack = document.querySelector('.marquee-track');
    if (marqueeTrack) {
        const clone = marqueeTrack.cloneNode(true);
        marqueeTrack.parentElement.appendChild(clone);
    }

    // 7. Navegación del Carrusel de Reseñas Google
    const grSlider = document.getElementById('gr-slider');
    const grPrev = document.getElementById('gr-prev');
    const grNext = document.getElementById('gr-next');

    if (grSlider && grPrev && grNext) {
        grPrev.addEventListener('click', () => {
            grSlider.scrollBy({ left: -310, behavior: 'smooth' });
        });
        grNext.addEventListener('click', () => {
            grSlider.scrollBy({ left: 310, behavior: 'smooth' });
        });
    }

    // 8. Acordeón FAQ
    const accordionItems = document.querySelectorAll('.accordion-item');
    accordionItems.forEach(item => {
        const btn = item.querySelector('.accordion-header');
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            accordionItems.forEach(acc => acc.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // 9. TODOS los CTAs y el botón flotante dirigen al formulario + preseleccionan interés
    const formCard = document.getElementById('lead-form-card');
    const leadForm = document.getElementById('vapora-lead-form');
    const nameInput = document.getElementById('lead-name');
    const phoneInput = document.getElementById('lead-whatsapp');
    const locationInput = document.getElementById('lead-location');
    const formSuccessBox = document.getElementById('form-success-box');
    const waFallbackLink = document.getElementById('wa-fallback-link');
    const resetFormBtn = document.getElementById('reset-form-btn');
    const formButtons = document.querySelectorAll('.js-to-form, a[href="#cotizar"]');

    formButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            closeMobileMenu();

            const sourceLabel = btn.classList.contains('whatsapp-float')
                ? 'boton_flotante_whatsapp'
                : (btn.textContent.trim().replace(/\s+/g, ' ') || 'cta_formulario');
            window.trackAddToCart(sourceLabel);

            const selectedInterest = btn.getAttribute('data-interest');
            if (selectedInterest) {
                const matchingRadio = document.querySelector(`input[name="interest"][value="${selectedInterest}"]`);
                if (matchingRadio) matchingRadio.checked = true;
            }

            if (formSuccessBox && !formSuccessBox.hidden && leadForm) {
                formSuccessBox.hidden = true;
                leadForm.hidden = false;
            }

            const targetSection = document.getElementById('cotizar');
            if (targetSection) {
                const y = targetSection.getBoundingClientRect().top + window.scrollY - 84;
                window.scrollTo({ top: y, behavior: 'smooth' });
            }

            if (formCard) {
                formCard.classList.remove('form-highlight');
                void formCard.offsetWidth;
                formCard.classList.add('form-highlight');
                setTimeout(() => formCard.classList.remove('form-highlight'), 1800);
            }

            setTimeout(() => {
                if (nameInput && leadForm && !leadForm.hidden) {
                    nameInput.focus({ preventScroll: true });
                }
            }, 650);
        });
    });

    // 10. Validación del Formulario y Envío a WhatsApp (+58 Venezuela)

    const errorName = document.getElementById('error-name');
    const errorWhatsapp = document.getElementById('error-whatsapp');
    const errorLocation = document.getElementById('error-location');

    // Limpieza automática de formato venezolano (quita +58 o 0 inicial si el usuario lo pega)
    const normalizeVePhone = (raw) => {
        let digits = raw.replace(/\D/g, '');
        if (digits.startsWith('58') && digits.length > 10) {
            digits = digits.slice(2);
        }
        if (digits.startsWith('0')) {
            digits = digits.slice(1);
        }
        return digits.slice(0, 10);
    };

    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            const clean = normalizeVePhone(phoneInput.value);
            if (clean.length > 3) {
                phoneInput.value = `${clean.slice(0, 3)} ${clean.slice(3)}`;
            } else {
                phoneInput.value = clean;
            }
            phoneInput.classList.remove('is-invalid');
            if (errorWhatsapp) errorWhatsapp.textContent = '';
        });
    }

    if (nameInput) {
        nameInput.addEventListener('input', () => {
            nameInput.classList.remove('is-invalid');
            if (errorName) errorName.textContent = '';
        });
    }

    if (locationInput) {
        locationInput.addEventListener('input', () => {
            locationInput.classList.remove('is-invalid');
            if (errorLocation) errorLocation.textContent = '';
        });
    }

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = nameInput.value.trim();
            const cleanPhone = normalizeVePhone(phoneInput.value);
            const location = locationInput.value.trim();

            let isValid = true;

            if (name.length < 2) {
                nameInput.classList.add('is-invalid');
                errorName.textContent = 'Por favor escribe tu nombre.';
                isValid = false;
            }

            if (!/^(412|414|416|422|424|426)\d{7}$/.test(cleanPhone)) {
                phoneInput.classList.add('is-invalid');
                errorWhatsapp.textContent = 'Ingresa un WhatsApp válido de Venezuela (10 dígitos, ej. 414 1234567).';
                isValid = false;
            }

            if (location.length < 2) {
                locationInput.classList.add('is-invalid');
                errorLocation.textContent = 'Por favor indica tu localidad o ciudad.';
                isValid = false;
            }

            if (!isValid) return;

            const formattedPhone = `+58 ${cleanPhone.slice(0, 3)}-${cleanPhone.slice(3)}`;

            // Disparar tracking preparado para Meta Pixel
            window.trackLeadConversion({
                name,
                whatsapp: formattedPhone,
                location,
                interest: 'Equipo Vapora ($120)'
            });

            // Mensaje exacto solicitado por el usuario
            const message = [
                '¡Hola Clima Solution! Quiero adquirir mi equipo Vapora.',
                `• Nombre: ${name}`,
                `• WhatsApp: ${formattedPhone}`,
                `• Localidad: ${location}`
            ].join('\n');

            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

            if (waFallbackLink) {
                waFallbackLink.href = whatsappUrl;
            }

            leadForm.hidden = true;
            if (formSuccessBox) formSuccessBox.hidden = false;

            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    if (resetFormBtn && leadForm && formSuccessBox) {
        resetFormBtn.addEventListener('click', () => {
            formSuccessBox.hidden = true;
            leadForm.hidden = false;
            nameInput.focus();
        });
    }
});
