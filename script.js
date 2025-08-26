// Main JavaScript untuk Website Komunitas

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
});

function initializeWebsite() {
    // Initialize navigation
    initNavigation();
    
    // Initialize forms
    initForms();
    
    // Initialize animations
    initAnimations();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize event handlers
    initEventHandlers();
}

// Navigation Functions
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.style.color = '#ffd700';
        }
    });
    
    // Mobile menu toggle (if needed)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });
    }
}

// Form Functions
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', handleFormSubmit);
    });
    
    // Real-time validation
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearErrors);
    });
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Basic validation
    if (!validateForm(form)) {
        return;
    }
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Mengirim...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        showNotification('Formulir berhasil dikirim!', 'success');
        form.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'Field ini wajib diisi');
            isValid = false;
        }
    });
    
    // Email validation
    const emailFields = form.querySelectorAll('input[type="email"]');
    emailFields.forEach(field => {
        if (field.value && !isValidEmail(field.value)) {
            showFieldError(field, 'Format email tidak valid');
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(e) {
    const field = e.target;
    
    if (field.hasAttribute('required') && !field.value.trim()) {
        showFieldError(field, 'Field ini wajib diisi');
        return;
    }
    
    if (field.type === 'email' && field.value && !isValidEmail(field.value)) {
        showFieldError(field, 'Format email tidak valid');
        return;
    }
    
    clearFieldError(field);
}

function clearErrors(e) {
    clearFieldError(e.target);
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = '#e74c3c';
}

function clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    field.style.borderColor = '#ddd';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Animation Functions
function initAnimations() {
    // Fade in animation for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    const animateElements = document.querySelectorAll('.feature-card, .card, .section');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Search Functions
function initSearch() {
    const searchInputs = document.querySelectorAll('.search-input');
    
    searchInputs.forEach(input => {
        input.addEventListener('input', debounce(handleSearch, 300));
    });
}

function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    const searchContainer = e.target.closest('.search-container');
    const searchResults = searchContainer?.querySelector('.search-results');
    
    if (!query) {
        if (searchResults) {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
        }
        return;
    }
    
    // Simulate search (replace with actual search logic)
    const mockResults = [
        { title: 'Diskusi Teknologi', type: 'Forum', url: 'forum.html' },
        { title: 'Event Meetup Bulanan', type: 'Event', url: 'events.html' },
        { title: 'Panduan Bergabung', type: 'Resource', url: 'resources.html' }
    ].filter(item => item.title.toLowerCase().includes(query));
    
    displaySearchResults(searchResults, mockResults);
}

function displaySearchResults(container, results) {
    if (!container) return;
    
    container.innerHTML = '';
    
    if (results.length === 0) {
        container.innerHTML = '<div class="no-results">Tidak ada hasil ditemukan</div>';
    } else {
        results.forEach(result => {
            const resultItem = document.createElement('div');
            resultItem.className = 'search-result-item';
            resultItem.innerHTML = `
                <a href="${result.url}">
                    <strong>${result.title}</strong>
                    <span class="result-type">${result.type}</span>
                </a>
            `;
            container.appendChild(resultItem);
        });
    }
    
    container.style.display = 'block';
}

// Event Handlers
function initEventHandlers() {
    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        const searchContainers = document.querySelectorAll('.search-container');
        searchContainers.forEach(container => {
            if (!container.contains(e.target)) {
                const results = container.querySelector('.search-results');
                if (results) {
                    results.style.display = 'none';
                }
            }
        });
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Fun floating emojis
    function createFloatingEmoji() {
        const emojis = ['🌟', '✨', '💫', '🎉', '🎊', '🌈', '💖', '🦄', '🎯', '🚀'];
        const emoji = document.createElement('div');
        emoji.className = 'emoji-float';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * window.innerWidth + 'px';
        emoji.style.top = window.innerHeight + 'px';
        
        document.body.appendChild(emoji);
        
        // Animate emoji floating up
        emoji.animate([
            { transform: 'translateY(0px) rotate(0deg)', opacity: 0 },
            { transform: 'translateY(-100px) rotate(180deg)', opacity: 1 },
            { transform: 'translateY(-' + (window.innerHeight + 100) + 'px) rotate(360deg)', opacity: 0 }
        ], {
            duration: 4000,
            easing: 'ease-out'
        }).onfinish = () => emoji.remove();
    }
    
    // Create floating emojis periodically
    setInterval(createFloatingEmoji, 3000);
    
    // Scroll reveal animation
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.scroll-reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('revealed');
            }
        });
    }
    
    window.addEventListener('scroll', revealOnScroll);
    
    // Add scroll reveal class to elements
    const elementsToReveal = document.querySelectorAll('.feature-card, .card, .section');
    elementsToReveal.forEach(el => el.classList.add('scroll-reveal'));
    
    // Interactive button effects
    document.querySelectorAll('.btn, .cta-button').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.5);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
    
    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Fungsi untuk menampilkan notifikasi dengan desain yang lucu
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    // Emoji berdasarkan type
    const emojis = {
        success: '🎉',
        error: '😱',
        warning: '⚠️',
        info: '💡'
    };
    
    notification.innerHTML = `
        <span class="notification-emoji">${emojis[type] || emojis.info}</span>
        <span class="notification-text">${message}</span>
    `;
    
    // Style untuk notifikasi
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '20px 25px',
        borderRadius: '25px',
        color: 'white',
        fontWeight: '700',
        fontFamily: 'Poppins, sans-serif',
        zIndex: '10000',
        transform: 'translateX(100%) scale(0.8)',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backdropFilter: 'blur(10px)',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        minWidth: '250px'
    });
    
    // Warna berdasarkan type
    const colors = {
        success: 'linear-gradient(135deg, #ff6b9d, #feca57)',
        error: 'linear-gradient(135deg, #ff6b6b, #ff8e8e)',
        warning: 'linear-gradient(135deg, #feca57, #ff9ff3)',
        info: 'linear-gradient(135deg, #48cae4, #54a0ff)'
    };
    
    notification.style.background = colors[type] || colors.info;
    
    document.body.appendChild(notification);
    
    // Animasi masuk dengan bounce
    setTimeout(() => {
        notification.style.transform = 'translateX(0) scale(1)';
    }, 100);
    
    // Animasi emoji
    const emojiElement = notification.querySelector('.notification-emoji');
    emojiElement.style.cssText = `
        font-size: 1.5rem;
        animation: bounce 0.6s ease-in-out;
    `;
    
    // Hapus setelah 5 detik dengan animasi
    setTimeout(() => {
        notification.style.transform = 'translateX(100%) scale(0.8)';
        notification.style.opacity = '0';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.remove();
            }
        }, 400);
    }, 5000);
}

// Fungsi untuk membuat confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#feca57', '#48cae4', '#ff9ff3', '#54a0ff'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * window.innerWidth}px;
            top: -10px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
        `;
        
        document.body.appendChild(confetti);
        
        // Animate confetti falling
        confetti.animate([
            { 
                transform: 'translateY(0px) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translateY(${window.innerHeight + 100}px) rotate(720deg)`, 
                opacity: 0 
            }
        ], {
            duration: Math.random() * 2000 + 1000,
            easing: 'ease-out'
        }).onfinish = () => confetti.remove();
    }
}

// Fungsi untuk efek shake pada elemen
function shakeElement(element) {
    element.style.animation = 'shake 0.5s ease-in-out';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Tambahkan CSS untuk animasi shake dan bounce
const interactiveStyles = document.createElement('style');
interactiveStyles.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes bounce {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(interactiveStyles);

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        createConfetti();
        showNotification('🎊 Konami Code Activated! You found the secret! 🎊', 'success');
        
        // Tambahkan efek rainbow pada body
        document.body.style.animation = 'rainbow 2s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
        
        konamiCode = [];
    }
});

// Forum specific functions
function initForum() {
    const forumCategories = document.querySelectorAll('.forum-category');
    const discussionItems = document.querySelectorAll('.discussion-item');
    
    // Category filtering
    forumCategories.forEach(category => {
        category.addEventListener('click', () => {
            const categoryType = category.dataset.category;
            filterDiscussions(categoryType);
            
            // Update active category
            forumCategories.forEach(cat => cat.classList.remove('active'));
            category.classList.add('active');
        });
    });
}

function filterDiscussions(category) {
    const discussions = document.querySelectorAll('.discussion-item');
    
    discussions.forEach(discussion => {
        if (category === 'all' || discussion.dataset.category === category) {
            discussion.style.display = 'block';
        } else {
            discussion.style.display = 'none';
        }
    });
}

// Event specific functions
function initEvents() {
    const eventCards = document.querySelectorAll('.event-card');
    const rsvpButtons = document.querySelectorAll('.rsvp-btn');
    
    rsvpButtons.forEach(button => {
        button.addEventListener('click', handleRSVP);
    });
}

function handleRSVP(e) {
    const button = e.target;
    const eventId = button.dataset.eventId;
    
    // Toggle RSVP status
    if (button.textContent === 'RSVP') {
        button.textContent = 'Batalkan RSVP';
        button.style.backgroundColor = '#e74c3c';
        showNotification('RSVP berhasil! Kami akan mengirim reminder.', 'success');
    } else {
        button.textContent = 'RSVP';
        button.style.backgroundColor = '#27ae60';
        showNotification('RSVP dibatalkan.', 'info');
    }
}

// Initialize page-specific functions based on current page
function initPageSpecific() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'forum.html':
            initForum();
            break;
        case 'events.html':
            initEvents();
            break;
        default:
            break;
    }
}

// Call page-specific initialization
document.addEventListener('DOMContentLoaded', initPageSpecific);

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Fade in animation untuk elemen
    const elements = document.querySelectorAll('.feature-card, .card, section');
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Add playful hover effects to cards
    document.querySelectorAll('.feature-card, .card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02) rotate(1deg)';
            
            // Add sparkle effect
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '✨';
            sparkle.style.cssText = `
                position: absolute;
                top: 10px;
                right: 10px;
                font-size: 1.2rem;
                animation: sparkle 1s ease-in-out;
                pointer-events: none;
                z-index: 10;
            `;
            this.style.position = 'relative';
            this.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });
    
    // Add wiggle effect to navigation links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.animation = 'wiggle 0.5s ease-in-out';
        });
        
        link.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Add pulse effect to logo
    const logo = document.querySelector('.logo');
    if (logo) {
        setInterval(() => {
            logo.style.animation = 'pulse 1s ease-in-out';
            setTimeout(() => {
                logo.style.animation = '';
            }, 1000);
        }, 5000);
    }
    
    // Add bounce effect to form inputs on focus
    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('focus', function() {
            this.style.animation = 'inputFocus 0.3s ease-out';
        });
        
        input.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Initialize page-specific functions
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    switch(currentPage) {
        case 'forum.html':
            initForum();
            break;
        case 'events.html':
            initEvents();
            break;
        case 'blog.html':
            initBlog();
            break;
        case 'gallery.html':
            initGallery();
            break;
        case 'membership.html':
            initMembership();
            break;
        case 'contact.html':
            initContact();
            break;
        case 'resources.html':
            initResources();
            break;
        default:
            // Home page initialization
            break;
    }
});

// Add additional CSS animations
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes wiggle {
        0%, 100% { transform: rotate(0deg); }
        25% { transform: rotate(-3deg); }
        75% { transform: rotate(3deg); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    @keyframes inputFocus {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
    }
    
    @keyframes sparkle {
        0% { transform: scale(0) rotate(0deg); opacity: 0; }
        50% { transform: scale(1) rotate(180deg); opacity: 1; }
        100% { transform: scale(0) rotate(360deg); opacity: 0; }
    }
    
    /* Fun cursor effects */
    .btn:hover, .cta-button:hover {
        cursor: pointer;
    }
    
    .feature-card:hover {
        cursor: pointer;
    }
    
    /* Add some fun transitions */
    * {
        transition: transform 0.3s ease, box-shadow 0.3s ease;
    }
`;
document.head.appendChild(additionalStyles);