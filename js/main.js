// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('shadow-md');
        navbar.classList.remove('shadow-sm');
        
        // Show Back to Top Button
        backToTop.classList.remove('opacity-0', 'invisible');
        backToTop.classList.add('opacity-100', 'visible');
    } else {
        navbar.classList.remove('shadow-md');
        navbar.classList.add('shadow-sm');
        
        // Hide Back to Top Button
        backToTop.classList.add('opacity-0', 'invisible');
        backToTop.classList.remove('opacity-100', 'visible');
    }
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
    
    // 切换图标
    const icon = menuToggle.querySelector('i');
    if (icon.classList.contains('fa-bars')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Smooth Scroll
const smoothScroll = function(targetId) {
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
        window.scrollTo({
            top: targetElement.offsetTop - 80, // Minus navbar height
            behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const icon = menuToggle.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
};

// Add smooth scroll to all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        if (targetId) {
            smoothScroll(targetId);
        }
    });
});

// Back to Top Button Function
backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// FAQ Accordion Effect
const faqToggles = document.querySelectorAll('.faq-toggle');

faqToggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
        const content = this.nextElementSibling;
        const icon = this.querySelector('i');
        
        // 切换内容显示/隐藏
        content.classList.toggle('hidden');
        
        // 切换图标
        if (content.classList.contains('hidden')) {
            icon.classList.remove('fa-minus');
            icon.classList.add('fa-plus');
            icon.style.transform = 'rotate(0deg)';
        } else {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-minus');
            icon.style.transform = 'rotate(180deg)';
        }
    });
});

// Product Color and Size Selection
const radioInputs = document.querySelectorAll('input[type="radio"]');

radioInputs.forEach(input => {
    input.addEventListener('change', function() {
        const name = this.getAttribute('name');
        const parent = this.closest('label').querySelector('div');
        
        // 移除同组其他选项的选中状态
        document.querySelectorAll(`input[name="${name}"]`).forEach(radio => {
            const siblingParent = radio.closest('label').querySelector('div');
            if (radio !== this) {
                if (name === 'size') {
                    siblingParent.classList.remove('border-primary');
                    siblingParent.classList.add('border-gray-200');
                } else if (name === 'color') {
                    siblingParent.classList.remove('border-primary');
                    siblingParent.classList.add('border-transparent');
                }
            }
        });
        
        // 添加当前选项的选中状态
        if (name === 'size') {
            parent.classList.remove('border-gray-200');
            parent.classList.add('border-primary');
        } else if (name === 'color') {
            parent.classList.remove('border-transparent');
            parent.classList.add('border-primary');
        }
    });
});

// Form Submission Handling
const contactForm = document.querySelector('form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all required fields');
            return;
        }
        
        // Simulate form submission
        alert('Thank you for your message! We will reply to you as soon as possible.');
        contactForm.reset();
    });
}

// Subscription Form Handling
const subscribeForm = document.querySelector('footer form');

if (subscribeForm) {
    subscribeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = subscribeForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (!email) {
            alert('Please enter your email address');
            return;
        }
        
        alert('Subscription successful! Thank you for your interest in Horizon Home.');
        subscribeForm.reset();
    });
}

// Product Card Hover Animation Enhancement
const productCards = document.querySelectorAll('.hover-lift');

productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '';
    });
});