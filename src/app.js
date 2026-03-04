/**
 * Handles sliding to the next or previous testimonial
 * @param {string} direction - The direction to slide ('next' or 'prev')
 */
function navigateSlide(direction) {
    const slides = document.querySelectorAll('.testimonial-slide');
    let currentIndex = 0;

    slides.forEach((slide, index) => {
        if (slide.classList.contains('slide-visible')) {
            currentIndex = index;
            slide.classList.remove('slide-visible');
            slide.classList.add('slide-hidden');
        }
    });

    if (direction === 'next') {
        currentIndex = (currentIndex + 1) % slides.length;
    } else {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    }

    slides[currentIndex].classList.remove('slide-hidden');
    slides[currentIndex].classList.add('slide-visible');
}

/**
 * Initializes the testimonial slider by attaching event listeners
 */
function initSlider() {
    const nextBtns = document.querySelectorAll('.btn-next');
    const prevBtns = document.querySelectorAll('.btn-prev');

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => navigateSlide('next'));
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => navigateSlide('prev'));
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSlider();
    // Initialize Lucide icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
