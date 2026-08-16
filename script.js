// Bodas de Ruby — Animaciones y Visor de Fotos Lightbox

document.addEventListener('DOMContentLoaded', () => {
    // Animaciones al hacer scroll
    const revealElements = document.querySelectorAll('[data-reveal]');

    if (revealElements.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Revelar también hijos con data-reveal si existen
                    const children = entry.target.querySelectorAll('[data-reveal]');
                    children.forEach((child) => child.classList.add('revealed'));
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.05,
            rootMargin: '50px 0px'
        });

        revealElements.forEach((el, index) => {
            el.style.transitionDelay = `${(index % 6) * 0.08}s`;
            observer.observe(el);
        });

        // Fallback: Revelar todos si no hay scroll después de 1 segundo por si acaso
        setTimeout(() => {
            revealElements.forEach(el => el.classList.add('revealed'));
        }, 800);
    }

    // Funcionalidad Lightbox (Visor de fotos)
    const modal = document.getElementById('lightbox-modal');
    const modalImg = document.getElementById('lightbox-img');
    const modalCaption = document.getElementById('lightbox-caption');
    const closeBtn = document.querySelector('.lightbox-close');
    const overlay = document.querySelector('.lightbox-overlay');

    const openLightbox = (imgSrc, altText) => {
        if (!modal || !modalImg) return;
        modalImg.src = imgSrc;
        modalImg.alt = altText;
        if (modalCaption) modalCaption.textContent = altText;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    // Agregar evento click a todos los marcos con imágenes (Galería y Nuestra Historia)
    const clickableFrames = document.querySelectorAll('.gallery-frame, .story-frame');
    clickableFrames.forEach((frame) => {
        const img = frame.querySelector('img');
        if (img) {
            frame.addEventListener('click', () => {
                const caption = frame.nextElementSibling?.classList.contains('gallery-caption') 
                    ? frame.nextElementSibling.textContent 
                    : img.alt;
                openLightbox(img.src, caption || img.alt);
            });
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (overlay) overlay.addEventListener('click', closeLightbox);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal?.classList.contains('active')) {
            closeLightbox();
        }
    });
});
