/* ================================================
   Sree Vishnu Homestay — Interactive JavaScript
   Premium animations, booking widget, gallery & more
   ================================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ========== HEADER SCROLL EFFECT ==========
    const header = document.getElementById('header');
    let lastScrollY = 0;

    const handleScroll = () => {
        const scrollY = window.scrollY;
        
        if (scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Hide/show header on scroll direction
        if (scrollY > 400) {
            if (scrollY > lastScrollY) {
                header.classList.add('header-hidden');
            } else {
                header.classList.remove('header-hidden');
            }
        } else {
            header.classList.remove('header-hidden');
        }
        lastScrollY = scrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });


    // ========== MOBILE NAVIGATION ==========
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileNavClose = document.getElementById('mobile-nav-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-book-btn');

    const openMobileNav = () => {
        mobileNav.classList.add('active');
        document.body.style.overflow = 'hidden';
        hamburger.classList.add('active');
    };

    const closeMobileNav = () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
        hamburger.classList.remove('active');
    };

    hamburger.addEventListener('click', openMobileNav);
    mobileNavClose.addEventListener('click', closeMobileNav);
    mobileNavLinks.forEach(link => link.addEventListener('click', closeMobileNav));

    // Close on outside click
    mobileNav.addEventListener('click', (e) => {
        if (e.target === mobileNav) closeMobileNav();
    });


    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // ========== BOOKING WIDGET ==========
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    const guestCount = document.getElementById('guest-count');
    const guestMinus = document.getElementById('guest-minus');
    const guestPlus = document.getElementById('guest-plus');
    const checkAvailabilityBtn = document.getElementById('check-availability-btn');

    // Set min dates
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const formatDate = (date) => date.toISOString().split('T')[0];
    checkinInput.min = formatDate(today);
    checkinInput.value = formatDate(today);
    checkoutInput.min = formatDate(tomorrow);
    checkoutInput.value = formatDate(tomorrow);

    // Update checkout min when checkin changes
    checkinInput.addEventListener('change', () => {
        const checkinDate = new Date(checkinInput.value);
        const nextDay = new Date(checkinDate);
        nextDay.setDate(nextDay.getDate() + 1);
        checkoutInput.min = formatDate(nextDay);
        if (new Date(checkoutInput.value) <= checkinDate) {
            checkoutInput.value = formatDate(nextDay);
        }
    });

    // Guest counter
    let guests = 2;
    const updateGuestDisplay = () => {
        guestCount.textContent = guests;
        guestMinus.disabled = guests <= 1;
        guestPlus.disabled = guests >= 10;
    };

    guestMinus.addEventListener('click', () => {
        if (guests > 1) { guests--; updateGuestDisplay(); }
    });

    guestPlus.addEventListener('click', () => {
        if (guests < 10) { guests++; updateGuestDisplay(); }
    });

    // Check availability button
    checkAvailabilityBtn.addEventListener('click', () => {
        const checkin = checkinInput.value;
        const checkout = checkoutInput.value;
        
        // Animate button
        checkAvailabilityBtn.classList.add('btn-loading');
        checkAvailabilityBtn.innerHTML = '<span class="spinner"></span> Checking...';
        
        setTimeout(() => {
            checkAvailabilityBtn.classList.remove('btn-loading');
            checkAvailabilityBtn.innerHTML = `
                <span>Check Availability</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            `;

            // Show availability modal
            showBookingConfirmation(checkin, checkout, guests);
        }, 1500);
    });


    // ========== BOOKING CONFIRMATION MODAL ==========
    function showBookingConfirmation(checkin, checkout, guests) {
        const checkinDate = new Date(checkin + 'T00:00:00');
        const checkoutDate = new Date(checkout + 'T00:00:00');
        const nights = Math.ceil((checkoutDate - checkinDate) / (1000 * 60 * 60 * 24));
        const totalPrice = nights * 1499;
        
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
        const checkinFormatted = checkinDate.toLocaleDateString('en-IN', options);
        const checkoutFormatted = checkoutDate.toLocaleDateString('en-IN', options);

        const modal = document.createElement('div');
        modal.className = 'booking-modal';
        modal.innerHTML = `
            <div class="booking-modal-backdrop"></div>
            <div class="booking-modal-content">
                <button class="booking-modal-close" aria-label="Close">&times;</button>
                <div class="booking-modal-header">
                    <div class="booking-modal-check">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                            <polyline points="22 4 12 14.01 9 11.01"/>
                        </svg>
                    </div>
                    <h3>Room Available! 🎉</h3>
                    <p>Great news — we have availability for your dates</p>
                </div>
                <div class="booking-modal-details">
                    <div class="booking-detail-row">
                        <span>Check-in</span>
                        <strong>${checkinFormatted}</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>Check-out</span>
                        <strong>${checkoutFormatted}</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>Guests</span>
                        <strong>${guests} ${guests === 1 ? 'Guest' : 'Guests'}</strong>
                    </div>
                    <div class="booking-detail-row">
                        <span>Duration</span>
                        <strong>${nights} ${nights === 1 ? 'Night' : 'Nights'}</strong>
                    </div>
                    <div class="booking-detail-divider"></div>
                    <div class="booking-detail-row booking-detail-total">
                        <span>Estimated Total</span>
                        <strong>₹${totalPrice.toLocaleString('en-IN')}</strong>
                    </div>
                    <div class="booking-detail-savings">
                        You save ₹${(nights * 390).toLocaleString('en-IN')} compared to OTAs!
                    </div>
                </div>
                <div class="booking-modal-actions">
                    <a href="https://wa.me/919876543210?text=${encodeURIComponent(
                        `Hi! I'd like to book a room at Sree Vishnu Homestay.\n\n📅 Check-in: ${checkinFormatted}\n📅 Check-out: ${checkoutFormatted}\n👥 Guests: ${guests}\n🌙 Nights: ${nights}\n\nPlease confirm availability and total cost. Thank you!`
                    )}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp btn-large booking-modal-whatsapp">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                        Book via WhatsApp
                    </a>
                    <a href="tel:+919876543210" class="btn-primary btn-large booking-modal-call">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                        Call to Book
                    </a>
                </div>
            </div>
        `;

        document.body.appendChild(modal);
        
        // Animate in
        requestAnimationFrame(() => {
            modal.classList.add('active');
        });

        // Close handlers
        const closeModal = () => {
            modal.classList.remove('active');
            setTimeout(() => modal.remove(), 300);
        };

        modal.querySelector('.booking-modal-close').addEventListener('click', closeModal);
        modal.querySelector('.booking-modal-backdrop').addEventListener('click', closeModal);
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escHandler);
            }
        });
    }


    // ========== GALLERY LIGHTBOX ==========
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    let currentImageIndex = 0;

    const galleryImages = Array.from(galleryItems).map(item => ({
        src: item.querySelector('img').src,
        caption: item.dataset.caption || ''
    }));

    const openLightbox = (index) => {
        currentImageIndex = index;
        lightboxImg.src = galleryImages[index].src;
        lightboxCaption.textContent = galleryImages[index].caption;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    const navigateLightbox = (direction) => {
        currentImageIndex = (currentImageIndex + direction + galleryImages.length) % galleryImages.length;
        lightboxImg.style.opacity = '0';
        lightboxImg.style.transform = direction > 0 ? 'translateX(30px)' : 'translateX(-30px)';
        
        setTimeout(() => {
            lightboxImg.src = galleryImages[currentImageIndex].src;
            lightboxCaption.textContent = galleryImages[currentImageIndex].caption;
            lightboxImg.style.opacity = '1';
            lightboxImg.style.transform = 'translateX(0)';
        }, 200);
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
        item.style.cursor = 'pointer';
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });


    // ========== SCROLL ANIMATIONS (Intersection Observer) ==========
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animation for grid items
                const delay = entry.target.closest('.amenities-grid, .gallery-grid, .reviews-grid, .pricing-grid, .badges-grid')
                    ? Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100
                    : 0;
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));


    // ========== COUNTER ANIMATIONS ==========
    const animateCounter = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    };


    // ========== ACTIVE NAV LINK HIGHLIGHT ==========
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightNav = () => {
        const scrollY = window.scrollY;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 120;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });


    // ========== PARALLAX HERO EFFECT ==========
    const heroSection = document.querySelector('.hero');
    const heroBgImg = document.querySelector('.hero-bg-img');

    window.addEventListener('scroll', () => {
        if (window.scrollY < window.innerHeight) {
            const parallax = window.scrollY * 0.4;
            heroBgImg.style.transform = `scale(1.1) translateY(${parallax}px)`;
        }
    }, { passive: true });


    // ========== TYPING EFFECT FOR HERO (subtle) ==========
    const heroSubtitle = document.querySelector('.hero-subtitle');
    

    // ========== REVIEW CARDS HOVER EFFECT ==========
    document.querySelectorAll('.review-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });


    // ========== PRICING CARD SHIMMER EFFECT ==========
    const featuredPricing = document.querySelector('.pricing-card-featured');
    if (featuredPricing) {
        setInterval(() => {
            featuredPricing.classList.add('shimmer');
            setTimeout(() => featuredPricing.classList.remove('shimmer'), 1000);
        }, 5000);
    }


    // ========== FLOATING WHATSAPP BUTTON VISIBILITY ==========
    const floatingWhatsapp = document.getElementById('floating-whatsapp');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            floatingWhatsapp.classList.add('visible');
        } else {
            floatingWhatsapp.classList.remove('visible');
        }
    }, { passive: true });


    // ========== FORM INPUT ANIMATIONS ==========
    document.querySelectorAll('.booking-input').forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });


    // ========== PRELOADER ==========
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
        
        // Trigger hero animations
        setTimeout(() => {
            document.querySelectorAll('.hero .animate-on-scroll').forEach((el, i) => {
                setTimeout(() => el.classList.add('visible'), i * 200);
            });
        }, 300);
    });


    // ========== TOUCH SWIPE FOR LIGHTBOX ==========
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const swipeDistance = touchStartX - touchEndX;
        
        if (Math.abs(swipeDistance) > 50) {
            if (swipeDistance > 0) {
                navigateLightbox(1); // Swipe left - next
            } else {
                navigateLightbox(-1); // Swipe right - prev
            }
        }
    }, { passive: true });

    console.log('🏠 Sree Vishnu Homestay — Website loaded successfully');
});
