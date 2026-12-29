// Little Mountain Studio — Interactive Behavior (Bilingual, Filter, CMS Lightbox)

let currentLanguage = 'zh';

function toggleLanguage() {
    switchLanguage(currentLanguage === 'zh' ? 'en' : 'zh');
}

function switchLanguage(lang) {
    currentLanguage = lang;
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hant';

    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        langBtn.textContent = lang === 'zh' ? 'EN' : '中文';
    }

    document.querySelectorAll('[data-zh][data-en]').forEach((el) => {
        el.textContent = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh');
    });
}

// Project Category Filter
function filterProjects(category, btn) {
    document.querySelectorAll('.f-btn').forEach((b) => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    document.querySelectorAll('.proj-card').forEach((card) => {
        const show = category === 'all' || card.getAttribute('data-cat') === category;
        card.classList.toggle('hidden', !show);
    });
}

// Admin Gallery Lightbox Logic
let currentProjectScreenshots = [];
let currentScreenshotIndex = 0;

const projectScreenshots = {
    flooring: [
        'porfolio/flooring/Screenshot 2026-01-16 at 11.00.24\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.00.42\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.00.55\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.01.07\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.01.17\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.01.32\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.01.52\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.02.08\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.02.13\u202fAM.png',
        'porfolio/flooring/Screenshot 2026-01-16 at 11.02.33\u202fAM.png'
    ],
    bakery: [
        'porfolio/bakery/Screenshot 2026-01-16 at 11.11.00\u202fAM.png',
        'porfolio/bakery/Screenshot 2026-01-16 at 11.11.15\u202fAM.png',
        'porfolio/bakery/Screenshot 2026-01-16 at 11.11.31\u202fAM.png',
        'porfolio/bakery/Screenshot 2026-01-16 at 11.11.36\u202fAM.png',
        'porfolio/bakery/Screenshot 2026-01-16 at 11.11.42\u202fAM.png'
    ],
    moreway: [
        'porfolio/moreway/Screenshot 2026-01-16 at 11.12.34\u202fAM.png',
        'porfolio/moreway/Screenshot 2026-01-16 at 11.12.47\u202fAM.png',
        'porfolio/moreway/Screenshot 2026-01-16 at 11.13.10\u202fAM.png',
        'porfolio/moreway/Screenshot 2026-01-16 at 11.13.22\u202fAM.png',
        'porfolio/moreway/Screenshot 2026-01-16 at 11.13.35\u202fAM.png',
        'porfolio/moreway/Screenshot 2026-01-16 at 11.13.46\u202fAM.png'
    ]
};

function openAdminGallery(projectId, event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }

    currentProjectScreenshots = projectScreenshots[projectId] || [];
    if (currentProjectScreenshots.length === 0) return;

    currentScreenshotIndex = 0;
    updateLightboxImage();

    const lightbox = document.getElementById('adminLightbox');
    if (lightbox) {
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');
        const showArrows = currentProjectScreenshots.length > 1 ? 'flex' : 'none';
        if (prevBtn) prevBtn.style.display = showArrows;
        if (nextBtn) nextBtn.style.display = showArrows;
    }
}

function updateLightboxImage() {
    const img = document.getElementById('lightboxImage');
    const counter = document.querySelector('.lightbox-counter');
    const loader = document.querySelector('.lightbox-loader');

    if (!img) return;

    img.style.opacity = '0';
    if (loader) loader.style.display = 'block';

    const src = currentProjectScreenshots[currentScreenshotIndex];
    const tempImg = new Image();
    tempImg.onload = () => {
        img.src = src;
        img.style.opacity = '1';
        if (loader) loader.style.display = 'none';
        if (counter) {
            counter.textContent = `${currentScreenshotIndex + 1} / ${currentProjectScreenshots.length}`;
        }
    };
    tempImg.onerror = () => {
        if (loader) loader.style.display = 'none';
    };
    tempImg.src = src;
}

function nextScreenshot() {
    if (currentProjectScreenshots.length > 0) {
        currentScreenshotIndex = (currentScreenshotIndex + 1) % currentProjectScreenshots.length;
        updateLightboxImage();
    }
}

function prevScreenshot() {
    if (currentProjectScreenshots.length > 0) {
        currentScreenshotIndex = (currentScreenshotIndex - 1 + currentProjectScreenshots.length) % currentProjectScreenshots.length;
        updateLightboxImage();
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('adminLightbox');
    if (lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    switchLanguage('zh');

    const lightbox = document.getElementById('adminLightbox');
    if (!lightbox) return;

    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            prevScreenshot();
        });
    }
    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            nextScreenshot();
        });
    }

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextScreenshot();
        if (e.key === 'ArrowLeft') prevScreenshot();
    });
});
