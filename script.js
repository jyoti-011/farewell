// --- Loader ---
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.visibility = 'hidden';
            initReveal();
            triggerInitialConfetti();
        }, 1500);
    }, 2000); // 2 second loading feeling
});

// --- Scroll Reveal Animations ---
function initReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    
    // Fallback for simple reveals
    const simpleObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 1s cubic-bezier(0.2, 0.8, 0.2, 1)';
        simpleObserver.observe(el);
    });
}



// --- Confetti ---
function triggerInitialConfetti() {
    var duration = 4000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#f9e1e0', '#e2d9f3', '#d4af37']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#f9e1e0', '#e2d9f3', '#d4af37']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}

window.triggerMoreConfetti = function() {
    confetti({
        particleCount: 150,
        spread: 120,
        origin: { y: 0.8 },
        colors: ['#f9e1e0', '#e2d9f3', '#fcebd5', '#d4af37'],
        disableForReducedMotion: true
    });
};

// --- Ethereal Particles (Much softer now) ---
function createParticle() {
    const container = document.getElementById('particles');
    const particle = document.createElement('div');
    
    const size = Math.random() * 4 + 2; 
    const startX = Math.random() * window.innerWidth;
    const duration = Math.random() * 15 + 15; 
    
    particle.style.position = 'absolute';
    particle.style.bottom = '-10px';
    particle.style.left = startX + 'px';
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.background = 'rgba(212, 175, 55, 0.3)';
    particle.style.borderRadius = '50%';
    particle.style.filter = 'blur(1px)';
    particle.style.pointerEvents = 'none';
    
    particle.animate([
        { transform: `translateY(0) scale(0)`, opacity: 0 },
        { opacity: 1, transform: `translateY(-20vh) scale(1)`, offset: 0.2 },
        { transform: `translateY(-110vh) scale(0)`, opacity: 0 }
    ], {
        duration: duration * 1000,
        easing: 'linear',
    });
    
    container.appendChild(particle);
    setTimeout(() => particle.remove(), duration * 1000);
}

setInterval(createParticle, 1500);
