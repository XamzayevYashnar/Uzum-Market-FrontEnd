const track = document.querySelector('.rasmAnimation');
let slides = document.querySelectorAll('.slide');

const firstClone = slides[0].cloneNode(true);
const lastClone = slides[slides.length - 1].cloneNode(true);

track.appendChild(firstClone);
track.insertBefore(lastClone, slides[0]);

slides = document.querySelectorAll('.slide');
const slideCount = slides.length;

let index = 1;

track.style.transition = 'none';
track.style.transform = `translateX(-${index * 100 / slideCount}%)`;

function updateSlide(withTransition = true) {
    track.style.transition = withTransition ? 'transform 0.5s ease-in-out' : 'none';
    track.style.transform = `translateX(-${index * 100 / slideCount}%)`;
}

function nextSlide() {
    if (index >= slideCount - 1) return;
    index++;
    updateSlide();
}

function prevSlide() {
    if (index <= 0) return;
    index--;
    updateSlide();
}

document.querySelector('.next').addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

document.querySelector('.prev').addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

track.addEventListener('transitionend', () => {
    if (index === slideCount - 1) {
        index = 1;
        updateSlide(false);
    }
    if (index === 0) {
        index = slideCount - 2;
        updateSlide(false);
    }
});

let autoSlide = setInterval(nextSlide, 3000);

function resetAutoSlide() {
    clearInterval(autoSlide);
    autoSlide = setInterval(nextSlide, 3000);
}