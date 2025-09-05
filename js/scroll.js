// Animação de scroll suave personalizada
function smoothScrollTo(targetPosition, duration = 800) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (!startTime) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const ease = t => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
        window.scrollTo(0, startPosition + (distance * ease(progress)));
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}

// Header fixo com efeito
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    if (header) {
        const scrollY = window.scrollY;
        header.classList.toggle('scrolled', scrollY > 100);
        header.style.opacity = 1 - Math.min(scrollY / 300, 0.2);
    }
});

// Botão "Voltar ao Topo" com animação
const backToTopBtn = document.querySelector('.back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', function () {
    const scrollPosition = window.scrollY + window.innerHeight;
    const pageHeight = document.documentElement.scrollHeight;

    // Mostra o botão apenas se o usuário estiver a menos de 300px do fim da página
    const nearBottom = pageHeight - scrollPosition < 300;

    backToTopBtn.classList.toggle('show', nearBottom);
});


    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        smoothScrollTo(0, 1000);
        this.style.transform = 'translateY(5px)';
        setTimeout(() => {
            this.style.transform = 'translateY(0)';
        }, 300);
    });
}

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        
        if (targetId === '#' || targetId === '') return;

        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerHeight = document.getElementById('header')?.offsetHeight || 80;
            smoothScrollTo(targetElement.offsetTop - headerHeight);
            this.classList.add('active-link');
            setTimeout(() => {
                this.classList.remove('active-link');
            }, 1000);
        }
    });
});

// Slider de parceiros otimizado para mobile - VERSÃO CORRIGIDA
const partnersSlider = document.querySelector('.partners-slider');
if (partnersSlider) {
    // 1. Duplica os itens apenas uma vez para loop infinito
    const items = partnersSlider.querySelectorAll('.partner-item');
    const originalItems = Array.from(items);
    
    // Clona apenas uma cópia dos itens originais
    originalItems.forEach(item => {
        partnersSlider.appendChild(item.cloneNode(true));
    });

    // 2. Configurações específicas para mobile
    const config = {
        normalSpeed: 0.5,
        mobileSpeed: 0.3,
        mobileBreakpoint: 768
    };

    let scrollPos = 0;
    let animationId = null;
    let currentSpeed = config.normalSpeed;
    let isMobile = window.innerWidth <= config.mobileBreakpoint;

    // 3. Função principal de auto-scroll
    function autoScroll() {
        scrollPos += currentSpeed;
        const maxScroll = partnersSlider.scrollWidth - partnersSlider.clientWidth;
        
        if (scrollPos >= maxScroll * 0.7) {
            // Em vez de resetar para 0, volte para a posição inicial dos itens originais
            scrollPos = 0;
            partnersSlider.scrollLeft = 0;
        } else {
            partnersSlider.scrollLeft = scrollPos;
        }
        
        animationId = requestAnimationFrame(autoScroll);
    }

    // 4. Adiciona classe para mobile e estiliza os ícones
    function handleMobileView() {
        isMobile = window.innerWidth <= config.mobileBreakpoint;
        
        if (isMobile) {
            partnersSlider.classList.add('mobile-view');
            currentSpeed = config.mobileSpeed;
            partnersSlider.style.touchAction = 'none';
            partnersSlider.style.pointerEvents = 'none';
        } else {
            partnersSlider.classList.remove('mobile-view');
            currentSpeed = config.normalSpeed;
            partnersSlider.style.touchAction = '';
            partnersSlider.style.pointerEvents = '';
        }
    }

    // 5. Inicialização responsiva
    function initSlider() {
        handleMobileView();
        partnersSlider.style.overflowX = 'hidden';
        
        // Inicia o auto-scroll
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
        autoScroll();
    }

    // 6. Gerenciamento de eventos
    window.addEventListener('load', initSlider);
    window.addEventListener('resize', handleMobileView);
    
    // Inicia o slider
    initSlider();
}