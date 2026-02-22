/**
 * ========================================
 * DICKY ARDIAN NUGRAHA PUTRA - Portfolio
 * JavaScript for Animations & Interactions
 * ========================================
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initOpeningScreen();
    initNavbar();
    initSmoothScroll();
    initRevealOnScroll();
    initSkillBars();
    initMobileMenu();
});

/**
 * Opening Splash Screen
 * Shows full screen animation before revealing content
 */
function initOpeningScreen() {
    const openingScreen = document.getElementById('opening-screen');
    
    // Hide opening screen after 2.5 seconds
    setTimeout(function() {
        openingScreen.classList.add('hidden');
        
        // Remove opening screen from DOM after transition
        setTimeout(function() {
            openingScreen.style.display = 'none';
        }, 800);
    }, 2500);
}

/**
 * Navbar scroll effect
 * Changes navbar style when scrolling
 */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Smooth scroll for navigation links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-links a, .scroll-down');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                const navLinksContainer = document.querySelector('.nav-links');
                const hamburger = document.querySelector('.hamburger');
                navLinksContainer.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });
}

/**
 * Reveal on scroll - Elements fade in when scrolled into view
 */
function initRevealOnScroll() {
    const revealElements = document.querySelectorAll('.reveal');
    
    // Check if element is in viewport
    function checkVisibility() {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    // Initial check
    checkVisibility();
    
    // Check on scroll
    window.addEventListener('scroll', checkVisibility);
}

/**
 * Skill bars animation
 * Animates progress bars when Skills section is visible
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsSection = document.getElementById('skills');
    let animated = false;
    
    function animateSkillBars() {
        if (animated) return;
        
        const sectionTop = skillsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 200) {
            skillBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                bar.style.width = progress + '%';
                bar.classList.add('animated');
            });
            animated = true;
        }
    }
    
    // Initial check
    animateSkillBars();
    
    // Check on scroll
    window.addEventListener('scroll', animateSkillBars);
}

/**
 * Mobile menu toggle
 */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
}

/**
 * Additional helper function for any hover effects
 * Can be extended as needed
 */
function initHoverEffects() {
    // Add any additional hover effects here if needed
    // Currently handled by CSS
}

// Export functions for potential future use
window.portfolioApp = {
    initNavbar,
    initSmoothScroll,
    initRevealOnScroll,
    initSkillBars,
    initMobileMenu
};
