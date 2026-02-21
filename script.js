const nav = document.querySelector('.nav');
const hero = document.querySelector('.hero-div');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Over the dark hero — go white/transparent
            nav.classList.add('nav-light');
        } else {
            // Past the hero — go back to navy
            nav.classList.remove('nav-light');
        }
    });
}, {
    threshold: 0,
    rootMargin: '-70px 0px 0px 0px'
});

observer.observe(hero);
