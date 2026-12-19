// Появление блоков при прокрутке
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll(
        '.about, .technology, .tech-card, .contact, .process, .process-item'
    ).forEach(element => {
        element.classList.add('reveal');
        observer.observe(element);
    });

    // Эффект наклона карточек
    document.querySelectorAll('.tech-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = ((x / rect.width) - 0.5) * 10;
            const rotateX = ((y / rect.height) - 0.5) * -10;

            card.style.transform =
                `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
});
// Анимация счётчиков
const counters = document.querySelectorAll('.counter');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = Number(counter.dataset.target);
            const suffix = counter.dataset.suffix || '';
            const duration = 1800;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const progress = Math.min(
                    (currentTime - startTime) / duration, 1
                );

                const value = Math.floor(target * progress);
                counter.textContent = value + suffix;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }

            requestAnimationFrame(updateCounter);
            counterObserver.unobserve(counter);
        }
    });
}, {
    threshold: 0.5
});

counters.forEach(counter => counterObserver.observe(counter));
// Световой эффект за курсором
const cursorGlow = document.querySelector('.cursor-glow');

if (cursorGlow) {
    document.addEventListener('mousemove', (event) => {
        cursorGlow.style.left = event.clientX + 'px';
        cursorGlow.style.top = event.clientY + 'px';
    });
        document.querySelectorAll('a, button').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorGlow.classList.add('hover');
        });

        element.addEventListener('mouseleave', () => {
            cursorGlow.classList.remove('hover');
        });
    });
}

    // Усиление свечения при наведении
    document.querySelectorAll('a, button').forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorGlow.classList.add('hover');
        });

        element.addEventListener('mouseleave', () => {
            cursorGlow.classList.remove('hover');
        });
    });

// Мобильное меню
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        navigation.classList.toggle('active');
        menuButton.classList.toggle('active');
    });

    navigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navigation.classList.remove('active');
            menuButton.classList.remove('active');
        });
    });
}
// Закрытие меню при клике вне него
document.addEventListener('click', (event) => {
    const menuButton = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('.navigation');

    if (!menuButton || !navigation) return;

    if (
        !menuButton.contains(event.target) &&
        !navigation.contains(event.target)
    ) {
        navigation.classList.remove('active');
        menuButton.classList.remove('active');
    }
});

// Закрытие меню клавишей Escape
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        document.querySelector('.navigation')?.classList.remove('active');
        document.querySelector('.menu-toggle')?.classList.remove('active');
    }
});
// Скрытие Preloader
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');

    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hide');

            setTimeout(() => {
                preloader.remove();
            }, 600);
        }, 500);
    }
});
// Эффект шапки при прокрутке
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});
// Мобильное меню NEXORA
const menuToggle = document.getElementById('menuToggle');
const mobileNavigation = document.getElementById('navigation');

if (menuToggle && mobileNavigation) {

    menuToggle.addEventListener('click', () => {
        mobileNavigation.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    mobileNavigation.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNavigation.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });
}