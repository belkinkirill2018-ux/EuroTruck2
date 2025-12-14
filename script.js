document.addEventListener('DOMContentLoaded', function() {
    // Инициализация слайдера
    const slider = document.querySelector('.slider');
    const slidesWrapper = document.querySelector('.slides-wrapper');
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    const slidesToShow = 3;
    const totalSlides = slides.length;
    
    function getSlidesToShow() {
        if (window.innerWidth <= 768) {
            return 1;
        } else if (window.innerWidth <= 1024) {
            return 2;
        } else {
            return 3;
        }
    }
    
    function updateSlider() {
        const slidesToShowCurrent = getSlidesToShow();
        const slideWidth = 100 / slidesToShowCurrent;
        const translateX = -currentSlide * slideWidth;
        
        slidesWrapper.style.transform = `translateX(${translateX}%)`;
        
        // Обновляем ширину слайдов
        slides.forEach(slide => {
            slide.style.minWidth = `${slideWidth}%`;
        });
    }
    
    // Переход к следующему слайду
    function nextSlide() {
        const slidesToShowCurrent = getSlidesToShow();
        currentSlide = (currentSlide + 1) % (totalSlides - slidesToShowCurrent + 1);
        updateSlider();
    }
    
    // Переход к предыдущему слайду
    function prevSlide() {
        const slidesToShowCurrent = getSlidesToShow();
        currentSlide = (currentSlide - 1 + (totalSlides - slidesToShowCurrent + 1)) % (totalSlides - slidesToShowCurrent + 1);
        updateSlider();
    }
    
    // Обработчики событий для кнопок
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Автоматическое перелистывание слайдов каждые 5 секунд
    let slideInterval = setInterval(nextSlide, 5000);
    
    // Остановка автопрокрутки при наведении на слайдер
    slider.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    // Возобновление автопрокрутки при уходе мыши
    slider.addEventListener('mouseleave', () => {
        slideInterval = setInterval(nextSlide, 5000);
    });
    
    // Обновление слайдера при изменении размера окна
    window.addEventListener('resize', updateSlider);
    
    // Инициализация слайдера
    updateSlider();
    
    // Плавная прокрутка для якорей
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
