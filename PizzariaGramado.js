const menuLinks = document.querySelectorAll('.floating-menu a');

menuLinks.forEach(link => {
    link.addEventListener('click', () => {

        menuLinks.forEach(item => {
            item.classList.remove('active');
        });

        link.classList.add('active');
    });
});

const slides = document.getElementById('carouselSlides');
const images = slides.querySelectorAll('img');

const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

const dotsContainer = document.getElementById('carouselDots');

let index = 0;

/* DOTS */

images.forEach((_, i) => {

    const dot = document.createElement('div');

    dot.classList.add('carousel-dot');

    if(i === 0){
        dot.classList.add('active');
    }

    dot.addEventListener('click', () => {
        index = i;
        updateCarousel();
    });

    dotsContainer.appendChild(dot);

});

const dots = document.querySelectorAll('.carousel-dot');

/* UPDATE */

function updateCarousel(){

    slides.style.transform =
        `translateX(-${index * 100}%)`;

    dots.forEach(dot =>
        dot.classList.remove('active')
    );

    dots[index].classList.add('active');
}

/* NEXT */

nextBtn.addEventListener('click', () => {

    index++;

    if(index >= images.length){
        index = 0;
    }

    updateCarousel();
});

/* PREV */

prevBtn.addEventListener('click', () => {

    index--;

    if(index < 0){
        index = images.length - 1;
    }

    updateCarousel();
});
