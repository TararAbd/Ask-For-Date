function scrollToSection(sectionId) {
    const section = document.querySelector(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        scrollToSection(targetId);
    });
});

const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        if (navMenu.style.display === 'flex') {
            navMenu.style.display = 'none';
        } else {
            navMenu.style.display = 'flex';
            navMenu.style.flexDirection = 'column';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '60px';
            navMenu.style.right = '20px';
            navMenu.style.background = 'white';
            navMenu.style.padding = '1rem';
            navMenu.style.borderRadius = '10px';
            navMenu.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
            navMenu.style.gap = '1rem';
        }
    });
}

const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

const addToOrderButtons = document.querySelectorAll('.menu-item .btn-small');
addToOrderButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const menuItem = e.target.closest('.menu-item');
        const pizzaName = menuItem.querySelector('.menu-item-title').textContent;
        
        button.textContent = 'Added! ✓';
        button.style.background = '#27ae60';
        button.style.color = 'white';
        
        setTimeout(() => {
            button.textContent = 'Add to Order';
            button.style.background = '';
            button.style.color = '';
        }, 2000);
    });
});

const orderButtons = document.querySelectorAll('.btn-primary, .btn-secondary');
orderButtons.forEach(button => {
    if (button.textContent.includes('Order') || button.textContent.includes('Reservation')) {
        button.addEventListener('click', (e) => {
            if (!e.target.hasAttribute('onclick')) {
                alert('Thank you for your interest! Our ordering system is coming soon. Please call us at (555) 123-4567 to place an order.');
            }
        });
    }
});

const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        item.style.transform = item.style.transform === 'scale(1.1)' ? 'scale(1)' : 'scale(1.1)';
        setTimeout(() => {
            item.style.transform = '';
        }, 300);
    });
});

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    const subscribeBtn = newsletterForm.querySelector('.btn-small');
    const emailInput = newsletterForm.querySelector('.newsletter-input');
    
    subscribeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        
        if (email && email.includes('@')) {
            alert('Thank you for subscribing to our newsletter!');
            emailInput.value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    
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
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
});
