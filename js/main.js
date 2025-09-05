// Loading Animation
window.addEventListener('load', function() {
    const loading = document.querySelector('.loading');
    setTimeout(() => {
        loading.classList.add('hide');
    }, 1000);
});

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

mobileMenuBtn.addEventListener('click', function() {
    navMenu.classList.toggle('active');
    this.innerHTML = navMenu.classList.contains('active') ? 
        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
        if (navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Services Data
// Services Data - Atualizado com os novos cards e ícones Flaticon
// Services Data - Atualizado com o ícone corrigido
const servicesData = [
    {
        title: "Cascavel Ordinária",
        description: "Conteúdo leve e bem-humorado sobre o dia a dia da cidade. Dicas, indicações e parcerias feitas com autenticidade e proximidade com o público.",
        image: "images/thumb-cascavel-ordinaria.png",
        icon: "fi fi-rr-star-comment-alt",
        link: "https://www.instagram.com/cascavelordinaria?igsh=MXRtaG81NHhhdnRqbw==",
        linkText: "Saiba mais"
    },
    {
        title: "Publicimídia",
        description: "Painéis de LED com alta visibilidade para valorizar e fortalecer sua marca. Presença garantida nas principais avenidas para fortalecer sua marca.",
        image: "images/thumb-publicimidia.png",
        icon: "fi fi-rr-megaphone",
        link: "https://www.instagram.com/publicimidia?igsh=MWJvdG52YTB0MmtpeA==",
        linkText: "Saiba mais"
    },
    {
        title: "85 Drive",
        description: "Conecte-se com motoristas de forma rápida e segura. Um app de mobilidade urbana feito para facilitar seu dia a dia.",
        image: "images/thumb-85-drive.png",
        icon: "fi fi-rr-car",
        link: "https://www.instagram.com/85drive?igsh=MWh2ejlocjBpeXg2ZQ==",
        linkText: "Saiba mais"
    },
    {
        title: "Tô de Olho Ceará",
        description: "Fique por dentro do que acontece no Ceará. Um portal de notícias que amplia a cobertura da região com agilidade.",
        image: "images/thumb-to-de-olho.png",
        icon: "fi fi-rr-document", // Ícone corrigido para fi-rs-newspaper
        link: "https://www.instagram.com/todeolhoceara?igsh=Nm1uYTRidnYzdnUx",
        linkText: "Saiba mais"
    },
    {
        title: "CO2 Digital",
        description: "Criação de Conteúdo, design e produção de vídeo. Agência de Marketing e Posicionamento.",
        image: "images/thumb-co2-digital.png",
        icon: "fi fi-rr-bulb",
        link: "https://www.instagram.com/co2digital?igsh=MTFraGl6dzZndDU2cA==",
        linkText: "Saiba mais"
    }
];
// Portfolio Data
const portfolioData = [
    {
        title: "Abertura Casa Pio",
        description: "Cobertura completa da inauguração da Casa Pio",
        image: "images/casapionoticia.jpg",
        category: "comercio"
    },
    {
        title: "Abertura de Loja",
        description: "Matéria especial sobre nova loja na cidade",
        image: "images/portfolio-store.jpg",
        category: "comercio"
    },
    {
        title: "Restaurante",
        description: "Destaque para novo restaurante na região",
        image: "images/portfolio-restaurant.jpg",
        category: "comercio"
    },
    {
        title: "Promoção de Verão",
        description: "Campanha de incentivo ao comércio local",
        image: "images/portfolio-summer.jpg",
        category: "comercio"
    },
    {
        title: "Serviços Automotivos",
        description: "Destaque para concessionária local",
        image: "images/portfolio-auto.jpg",
        category: "comercio"
    },
    {
        title: "Campanha Social",
        description: "Cobertura de evento beneficente",
        image: "images/portfolio-social.jpg",
        category: "social"
    }
];

// Partners Data
const partnersData = [
    { logo: "images/casapio.jpg" },
    { logo: "images/adidass.png" },
    { logo: "images/ifood.png" },
    { logo: "images/saogeraldo.png" },
    { logo: "images/avine.png" },
    { logo: "images/crosby.jpg" },
    { logo: "images/engenhariaa.png" }
];

// Load Services
function loadServices() {
    const servicesGrid = document.querySelector('.services-grid');
    
    servicesData.forEach(service => {
        const serviceCard = document.createElement('div');
        serviceCard.className = 'service-card';
        
        serviceCard.innerHTML = `
            <div class="service-image">
                <img src="${service.image}" alt="${service.title}">
            </div>
            <div class="service-content">
                <div class="service-icon">
                    <i class="${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <a href="${service.link}" ${service.link.includes('http') ? 'target="_blank"' : ''} class="btn btn-outline" style="margin-top: 15px;">
                    ${service.linkText.includes('Instagram') ? '<i class="fab fa-instagram"></i> ' : ''}${service.linkText}
                </a>
            </div>
        `;
        
        servicesGrid.appendChild(serviceCard);
    });
}

// Load Portfolio
function loadPortfolio() {
    const portfolioGrid = document.querySelector('.portfolio-grid');
    
    portfolioData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);
        
        portfolioItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}" class="portfolio-img">
            <div class="portfolio-overlay">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <a href="#" class="btn btn-outline">Ver Mais</a>
            </div>
        `;
        
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Load Partners
function loadPartners() {
    const partnersSlider = document.querySelector('.partners-slider');
    
    partnersData.forEach(partner => {
        const partnerItem = document.createElement('div');
        partnerItem.className = 'partner-item';
        
        partnerItem.innerHTML = `
            <img src="${partner.logo}" alt="Parceiro">
        `;
        
        partnersSlider.appendChild(partnerItem);
    });
}

// Portfolio Filter
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Form Submission
function initForms() {
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Here you would typically send the form data to a server
            // For demonstration, we'll just show an alert
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            
            // Reset the form
            contactForm.reset();
        });
    }

    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            alert(`Obrigado por se inscrever! Você receberá nossas novidades no email ${emailInput.value}`);
            
            emailInput.value = '';
        });
    }
}

// Initialize all functions when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    loadServices();
    loadPortfolio();
    loadPartners();
    initPortfolioFilter();
    initForms();
});