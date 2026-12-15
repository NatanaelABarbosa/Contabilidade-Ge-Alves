new Swiper('.reviews-swiper', {
    slidesPerView: 1,
    spaceBetween: 16,
    rewind: true,
    navigation: {
        prevEl: '#prevBtn',
        nextEl: '#nextBtn',
    },
    pagination: {
        el: '.reviews-pagination',
        clickable: true,
    },
    breakpoints: {
        576: { slidesPerView: 2 },   
        768: { slidesPerView: 3 },   
        992: { slidesPerView: 4 }, 
    }
});