new Swiper('.slider__recom', {
    slidesPerView: 1,
    spaceBetween: 50,
    direction: 'horizontal',
    autoHeight: false,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    
    breakpoints: {
        700: {
            direction: 'vertical',
            slidesPerView: 3,
            spaceBetween: 16,
            slidesPerView: 'auto',
        },

        980: {
            direction: 'horizontal',
            slidesPerView: 3,
            spaceBetween: 24,
            autoHeight: false,
        }
    }
});

new Swiper('.slider__enter__service', {
    slidesPerView: 1,
    spaceBetween: 50,
    direction: 'horizontal',
    autoHeight: false,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    
    breakpoints: {
        700: {
            direction: 'vertical',
            slidesPerView: 2,
            spaceBetween: 16,
            slidesPerView: 'auto',
        },

        980: {
            direction: 'horizontal',
            slidesPerView: 2,
            spaceBetween: 24,
            autoHeight: false,
        }
    }
});


new Swiper('.slider__project', {
    slidesPerView: 1, 
    spaceBetween: 50,
    autoHeight: false,
    centeredSlides: false,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    
    breakpoints: {
        690: {
            slidesPerView: 2,
            spaceBetween: 16, 
        },
        1280: {
            initialSlide: 1,
            slidesPerView: 3,
            spaceBetween: 19,
            centeredSlides: true,
            
        },
    }
});
