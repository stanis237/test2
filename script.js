document.addEventListener('DOMContentLoaded', () => {
    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to the clicked one
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    mobileMenuBtn.addEventListener('click', () => {
        if (nav.style.display === 'block') {
            nav.style.display = 'none';
            mobileMenuBtn.innerHTML = '<i class="ph ph-list"></i>';
        } else {
            nav.style.display = 'block';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.background = '#12121a';
            nav.style.padding = '20px';
            nav.style.zIndex = '1000';
            
            const ul = nav.querySelector('ul');
            ul.style.flexDirection = 'column';
            ul.style.alignItems = 'center';

            mobileMenuBtn.innerHTML = '<i class="ph ph-x"></i>';
        }
    });

    // Close menu on link click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                nav.style.display = 'none';
                mobileMenuBtn.innerHTML = '<i class="ph ph-list"></i>';
            }
        });
    });

    // Load more projects button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            alert("De nouveaux projets seront ajoutés très prochainement !");
        });
    }

    // Currency Converter
    const btnEur = document.getElementById('btn-eur');
    const btnFcfa = document.getElementById('btn-fcfa');
    const priceAmounts = document.querySelectorAll('.price-amount');
    const priceCurrencies = document.querySelectorAll('.price-currency');

    const conversionRate = 655.957;

    if (btnEur && btnFcfa) {
        btnEur.addEventListener('click', () => {
            btnEur.classList.add('active');
            btnFcfa.classList.remove('active');
            
            priceAmounts.forEach(amount => {
                const eurPrice = amount.getAttribute('data-eur');
                amount.innerText = eurPrice;
            });
            
            priceCurrencies.forEach(curr => {
                curr.innerText = '€';
            });
        });

        btnFcfa.addEventListener('click', () => {
            btnFcfa.classList.add('active');
            btnEur.classList.remove('active');
            
            priceAmounts.forEach(amount => {
                const eurPrice = parseFloat(amount.getAttribute('data-eur'));
                const fcfaPrice = Math.round(eurPrice * conversionRate);
                amount.innerText = fcfaPrice.toLocaleString('fr-FR');
            });
            
            priceCurrencies.forEach(curr => {
                curr.innerText = ' FCFA';
            });
        });
    }

    // Video Modal
    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');
    const closeModal = document.querySelector('.close-modal');
    const playOverlays = document.querySelectorAll('.play-overlay');

    if (modal && modalVideo) {
        playOverlays.forEach(overlay => {
            overlay.style.cursor = 'pointer';
            overlay.addEventListener('click', function() {
                const projectCard = this.closest('.project-card');
                const cardVideo = projectCard.querySelector('video');
                
                if (cardVideo) {
                    const videoSrc = cardVideo.getAttribute('src');
                    modalVideo.src = videoSrc;
                    modal.style.display = 'flex';
                    setTimeout(() => {
                        modal.classList.add('show');
                        modalVideo.play();
                    }, 10);
                }
            });
        });

        const closeVideoModal = () => {
            modal.classList.remove('show');
            modalVideo.pause();
            setTimeout(() => {
                modal.style.display = 'none';
                modalVideo.src = '';
            }, 300);
        };

        if (closeModal) {
            closeModal.addEventListener('click', closeVideoModal);
        }

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeVideoModal();
            }
        });
    }

    // Testimonials Slider
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    if (slides.length > 0 && prevBtn && nextBtn) {
        nextBtn.addEventListener('click', () => {
            let index = currentSlide + 1;
            if (index >= slides.length) index = 0;
            showSlide(index);
        });

        prevBtn.addEventListener('click', () => {
            let index = currentSlide - 1;
            if (index < 0) index = slides.length - 1;
            showSlide(index);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
            });
        });
        
        // Autoplay
        setInterval(() => {
            let index = currentSlide + 1;
            if (index >= slides.length) index = 0;
            showSlide(index);
        }, 6000);
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
