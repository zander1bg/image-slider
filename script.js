const wrapper = document.getElementById('sliderWrapper');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const slides = document.querySelectorAll('.slide');

let currentIndex = 0;
const totalSlides = slides.length;

// Функция, която придвижва слайдъра до правилната снимка
function updateSlider() {
    wrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Слушател за бутона "Следваща снимка"
nextBtn.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex >= totalSlides) {
        currentIndex = 0; // Връщане в началото за безкраен цикъл
    }
    updateSlider();
});

// Слушател за бутона "Предишна снимка"
prevBtn.addEventListener('click', () => {
    currentIndex--;
    if (currentIndex < 0) {
        currentIndex = totalSlides - 1; // Отиване на последната снимка
    }
    updateSlider();
});

// --- Свайп функционалност за мобилни устройства ---
let touchStartX = 0;
let touchEndX = 0;

wrapper.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

wrapper.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, { passive: true });

function handleSwipe() {
    // Ако приплъзването е достатъчно дълго (над 50 пиксела)
    if (touchStartX - touchEndX > 50) {
        nextBtn.click(); // Свайп наляво -> следваща снимка
    }
    if (touchEndX - touchStartX > 50) {
        prevBtn.click(); // Свайп надясно -> предишна снимка
    }
}