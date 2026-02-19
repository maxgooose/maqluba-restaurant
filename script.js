// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
const navLinkItems = document.querySelectorAll('.nav-links a');
navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Menu Type Toggle (Menu vs Catering)
const menuTypeButtons = document.querySelectorAll('.menu-type-btn');
const menuTypeContents = document.querySelectorAll('.menu-type-content');

menuTypeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const type = btn.getAttribute('data-menu-type');
        
        // Toggle active on type buttons
        menuTypeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Toggle active on content containers
        menuTypeContents.forEach(c => c.classList.remove('active'));
        const activeContent = document.querySelector(`.menu-type-content[data-menu-type="${type}"]`);
        if (activeContent) {
            activeContent.classList.add('active');
            
            // Activate first category button and category in the new content
            const firstCatBtn = activeContent.querySelector('.category-btn');
            const allCatBtns = activeContent.querySelectorAll('.category-btn');
            const allCats = activeContent.querySelectorAll('.menu-category');
            
            allCatBtns.forEach(b => b.classList.remove('active'));
            allCats.forEach(c => c.classList.remove('active'));
            
            if (firstCatBtn) {
                firstCatBtn.classList.add('active');
                const firstCat = activeContent.querySelector(`.menu-category[data-category="${firstCatBtn.getAttribute('data-category')}"]`);
                if (firstCat) firstCat.classList.add('active');
            }
        }
    });
});

// Menu Category Filter (works within each menu-type-content)
document.querySelectorAll('.category-btn').forEach(button => {
    button.addEventListener('click', () => {
        // Find the parent content container
        const container = button.closest('.menu-type-content');
        if (!container) return;
        
        // Remove active from sibling buttons
        container.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        
        const categoryToShow = button.getAttribute('data-category');
        
        // Hide all categories in this container
        container.querySelectorAll('.menu-category').forEach(cat => cat.classList.remove('active'));
        
        // Show selected
        const selected = container.querySelector(`.menu-category[data-category="${categoryToShow}"]`);
        if (selected) {
            selected.classList.add('active');
            
            const menuSection = document.getElementById('menu');
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = menuSection.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu items for animation
const menuItems = document.querySelectorAll('.menu-item');
menuItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});

// Observe gallery items
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
});

// Observe contact cards
const contactCards = document.querySelectorAll('.contact-card');
contactCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Preload images
window.addEventListener('load', () => {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.style.opacity = '1';
        } else {
            img.addEventListener('load', () => {
                img.style.opacity = '1';
            });
        }
    });
});

// Add loading state to images
document.querySelectorAll('img').forEach(img => {
    img.style.transition = 'opacity 0.5s ease';
    if (!img.complete) {
        img.style.opacity = '0';
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    const navbarHeight = navbar.offsetHeight;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

