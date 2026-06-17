const images = [
    { id: 1, url: 'https://picsum.photos/seed/gs1/800/1000', category: 'landscape', size: 'tall' },
    { id: 2, url: 'https://picsum.photos/seed/gs2/1000/800', category: 'portrait', size: 'wide' },
    { id: 3, url: 'https://picsum.photos/seed/gs3/800/600', category: 'nature', size: 'normal' },
    { id: 4, url: 'https://picsum.photos/seed/gs4/800/1200', category: 'architecture', size: 'tall' },
    { id: 5, url: 'https://picsum.photos/seed/gs5/1200/800', category: 'landscape', size: 'wide' },
    { id: 6, url: 'https://picsum.photos/seed/gs6/600/800', category: 'portrait', size: 'normal' },
    { id: 7, url: 'https://picsum.photos/seed/gs7/1000/600', category: 'nature', size: 'normal' },
    { id: 8, url: 'https://picsum.photos/seed/gs8/800/1000', category: 'architecture', size: 'tall' },
    { id: 9, url: 'https://picsum.photos/seed/gs9/1200/1200', category: 'landscape', size: 'big' },
    { id: 10, url: 'https://picsum.photos/seed/gs10/800/600', category: 'portrait', size: 'normal' },
    { id: 11, url: 'https://picsum.photos/seed/gs11/600/900', category: 'nature', size: 'tall' },
    { id: 12, url: 'https://picsum.photos/seed/gs12/1000/800', category: 'architecture', size: 'wide' },
    { id: 13, url: 'https://picsum.photos/seed/gs13/800/1000', category: 'landscape', size: 'tall' },
    { id: 14, url: 'https://picsum.photos/seed/gs14/800/600', category: 'portrait', size: 'normal' },
    { id: 15, url: 'https://picsum.photos/seed/gs15/1000/800', category: 'architecture', size: 'wide' },
    { id: 16, url: 'https://picsum.photos/seed/gs16/800/1200', category: 'landscape', size: 'tall' },
];

const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');
const header = document.getElementById('header');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');

let currentImageIndex = 0;
let filteredImages = [...images];
let currentFilter = 'all';

function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';
    filteredImages = filter === 'all' ? [...images] : images.filter(img => img.category === filter);
    currentFilter = filter;

    filteredImages.forEach((image) => {
        const item = document.createElement('div');
        item.className = `gallery-item ${image.size}`;
        item.setAttribute('data-category', image.category);

        const img = document.createElement('img');
        img.loading = 'lazy';
        img.src = image.url;
        img.alt = `观止设计作品 ${image.id}`;

        img.onload = () => item.style.backgroundColor = 'transparent';
        item.appendChild(img);

        item.addEventListener('click', () => {
            const realIndex = images.indexOf(image);
            openLightbox(realIndex);
        });

        galleryGrid.appendChild(item);
    });
}

function openLightbox(index) {
    currentImageIndex = index;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightboxImage() {
    const image = images[currentImageIndex];
    lightboxImage.src = image.url;
    lightboxImage.alt = `观止设计作品 ${image.id}`;
    lightboxCounter.textContent = `${currentImageIndex + 1} / ${images.length}`;
}

function showPrev() {
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateLightboxImage();
}

function showNext() {
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateLightboxImage();
}

// 移动端手势
let touchStartX = 0;
lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, {passive: true});

lightbox.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
        diff > 0 ? showNext() : showPrev();
    }
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
});

function setActiveFilter(filterValue) {
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.filter === filterValue) link.classList.add('active');
    });
    renderGallery(filterValue);
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveFilter(link.dataset.filter);
    });
});

document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        setActiveFilter(link.dataset.filter);
        mobileNav.classList.remove('active');
    });
});

mobileMenuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
});

document.addEventListener('click', (e) => {
    if (!mobileNav.contains(e.target) && e.target !== mobileMenuBtn) {
        mobileNav.classList.remove('active');
    }
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
});

renderGallery();