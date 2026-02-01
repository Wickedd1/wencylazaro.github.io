// ============================================
// EDIT YOUR CONTENT HERE - Easy to customize!
// ============================================

const PORTFOLIO_CONTENT = {
    // Personal Info
    name: "Wencyy",
    fullName: "Lazaro, Wency L.",
    title: "Web Developer | Network Engineer",
    yearsExperience: "0+",
    profileImage: "433.png",
    
    // Social Links - Change to your own links!
    socialLinks: {
        github: "https://github.com/Wickedd1",
        linkedin: "https://linkedin.com/in/yourusername",
        instagram: "https://instagram.com/yourusername",
        dribbble: "https://dribbble.com/yourusername"
    },
    
    // About Me - Edit your about information!
    about: {
        image: "433.png",
        description1: "I’m a graduating Information Technology student passionate about web development. Skilled in HTML, CSS, JavaScript, React, and MySQL, I enjoy creating clean, responsive, and dynamic websites through academic and personal projects.",
        description2: "I’m also exploring Network Engineering to expand my technical foundation. Open to internships, entry‑level roles, or freelance work, I’m eager to collaborate, learn, and contribute to building impactful solutions.",
        specialties: [
            { icon: "💻", name: "Frontend Development" },
            { icon: "🔧", name: "Backend Development" },
            { icon: "🎓", name: "Information Technology" }
        ]
    },
    
    // Skills - Add or remove skills as needed!
    skills: [
        { name: "HTML", icon: "🌐" },
        { name: "CSS", icon: "🎨" },
        { name: "JavaScript", icon: "⚡" },
        { name: "ReactJS", icon: "⚛️" },
        { name: "Tailwind CSS", icon: "🎨" },
        { name: "NodeJS", icon: "🟢" },
        { name: "ExpressJS", icon: "🚂" },
        { name: "MongoDB", icon: "🍃" },
        { name: "MySQL", icon: "🐬" },
        { name: "Git", icon: "📦" },
        { name: "GitHub", icon: "🐙" },
    ],
    
    // Projects - Add or remove projects as needed!
    projects: [
        {
            title: "TaskTrack",
            category: "Plan. Track. Achieve.",
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop",
            color: "#2E5C8A",
            liveUrl: "https://wickedd1.github.io/Scheduler/"
        },
        {
            title: "Tylers Services Website",
            category: "Website",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
            color: "#F59E0B",
            liveUrl: "https://yourusername.github.io/tylers-services-website"
        },
        {
            title: "UNILAD DU Support System",
            category: "Full Stack Application",
            image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop",
            color: "#6366F1",
            liveUrl: "https://yourusername.github.io/unilad-du-support"
        },
        {
            title: "JoyAmil Bulk SMS Platform",
            category: "Dashboard Platform",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            color: "#7C3AED",
            liveUrl: "https://yourusername.github.io/joyamil-sms"
        },
        {
            title: "FlexFlow Cloud Manager",
            category: "SaaS Platform",
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=400&fit=crop",
            color: "#8B5CF6",
            liveUrl: "https://yourusername.github.io/flexflow-cloud-manager"
        },
        {
            title: "Tylers HRM Platform",
            category: "Organization Platform",
            image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop",
            color: "#EA580C",
            liveUrl: "https://yourusername.github.io/tylers-hrm"
        }
    ],
    
    // Contact Info - Update with your details!
    contact: {
        phone: "+970-547-8721",
        email: "lazarowenz4@gmail.com",
        address: "Santa Rosa Laguna, Philippines"
    }
};

// ============================================
// CODE BELOW - You don't need to edit this unless you want to customize functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Load content into the page
    loadContent();
    
    // Initialize custom cursor
    initCustomCursor();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize smooth scrolling for nav links
    initSmoothScroll();
    
    // Initialize form handling
    initFormHandling();
    
    // Initialize enhanced animations
    initParallaxEffects();
    initMouseEffects();
    initStaggeredAnimations();
    initNavbarScroll();
    initTypingEffect();
});

// Load content from PORTFOLIO_CONTENT object into HTML
function loadContent() {
    // Update navigation and footer
    document.getElementById('nav-logo').textContent = PORTFOLIO_CONTENT.name;
    document.getElementById('footer-logo').textContent = PORTFOLIO_CONTENT.name;
    document.getElementById('footer-name').textContent = PORTFOLIO_CONTENT.name;
    
    // Update hero section
    // Ensure middle initial stays beside first name by inserting a non-breaking space
    (function() {
        const raw = PORTFOLIO_CONTENT.fullName || '';
        let formatted = raw;

        // Break into tokens and look for a middle-initial token (single letter or letter + dot)
        const tokens = raw.split(/\s+/);
        for (let i = 0; i < tokens.length; i++) {
            if (/^[A-Za-z]\.?$/.test(tokens[i])) {
                // join the middle initial with the previous token using a non-breaking space
                if (i - 1 >= 0) {
                    tokens[i - 1] = tokens[i - 1] + '&nbsp;' + tokens[i];
                    tokens.splice(i, 1);
                }
                break;
            }
        }
        formatted = tokens.join(' ');
        const el = document.getElementById('hero-full-name');
        if (el) el.innerHTML = formatted;
    })();
    document.getElementById('hero-title').textContent = PORTFOLIO_CONTENT.title;
    document.getElementById('experience-years').textContent = PORTFOLIO_CONTENT.yearsExperience;
    document.getElementById('profile-image').src = PORTFOLIO_CONTENT.profileImage;
    document.getElementById('profile-image').alt = PORTFOLIO_CONTENT.fullName;
    
    // Update social links
    document.querySelector('.github-link').href = PORTFOLIO_CONTENT.socialLinks.github;
    document.querySelector('.linkedin-link').href = PORTFOLIO_CONTENT.socialLinks.linkedin;
    document.querySelector('.instagram-link').href = PORTFOLIO_CONTENT.socialLinks.instagram;
    document.querySelector('.dribbble-link').href = PORTFOLIO_CONTENT.socialLinks.dribbble;
    
    // Update contact info
    document.getElementById('contact-phone').textContent = PORTFOLIO_CONTENT.contact.phone;
    document.getElementById('contact-email').textContent = PORTFOLIO_CONTENT.contact.email;
    document.getElementById('contact-address').textContent = PORTFOLIO_CONTENT.contact.address;
    
    // Load about section
    loadAboutSection();
    
    // Load skills section
    loadSkills();
    
    // Load projects
    loadProjects();
}

// Load about section content
function loadAboutSection() {
    // Update about image
    document.getElementById('about-image').src = PORTFOLIO_CONTENT.about.image;
    document.getElementById('about-name').textContent = PORTFOLIO_CONTENT.name;
    document.getElementById('about-description').textContent = PORTFOLIO_CONTENT.about.description1;
    document.getElementById('about-description-2').textContent = PORTFOLIO_CONTENT.about.description2;
    
    // Load specialty tags
    const specialtyTagsContainer = document.getElementById('specialty-tags');
    specialtyTagsContainer.innerHTML = '';
    
    PORTFOLIO_CONTENT.about.specialties.forEach((specialty, index) => {
        const tag = document.createElement('div');
        tag.className = 'specialty-tag';
        tag.style.animationDelay = `${index * 0.1}s`;
        tag.innerHTML = `
            <span class="specialty-icon">${specialty.icon}</span>
            <span>${specialty.name}</span>
        `;
        specialtyTagsContainer.appendChild(tag);
    });
}

// Load skills into the grid
function loadSkills() {
    const skillsContainer = document.getElementById('skills-container');
    skillsContainer.innerHTML = '';
    
    PORTFOLIO_CONTENT.skills.forEach((skill, index) => {
        const skillBadge = document.createElement('div');
        skillBadge.className = 'skill-badge animate-on-scroll';
        skillBadge.style.animationDelay = `${index * 0.05}s`;
        skillBadge.innerHTML = `
            <span class="skill-icon">${skill.icon}</span>
            <span>${skill.name}</span>
        `;
        skillsContainer.appendChild(skillBadge);
    });
}

// Load projects into the grid
function loadProjects() {
    const projectsGrid = document.getElementById('projects-grid');
    projectsGrid.innerHTML = '';
    
    PORTFOLIO_CONTENT.projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card animate-on-scroll';
        projectCard.style.animationDelay = `${index * 0.1}s`;
        
        // Build project inner content
        const innerHTML = `
            <div class="project-image-wrapper" style="background-color: ${project.color}">
                <img src="${project.image}" alt="${project.title}" class="project-image">
            </div>
            <h3 class="project-title">${project.title}</h3>
            <p class="project-category">${project.category}</p>
            <div class="project-actions">
                ${project.liveUrl ? `<a class="view-live-button" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">View Live</a>` : ''}
            </div>
        `;

        projectCard.innerHTML = innerHTML;
        projectsGrid.appendChild(projectCard);
    });
    
    // Re-initialize scroll animations for the new elements
    initScrollAnimations();
}

// Custom cursor tracking - minimal
function initCustomCursor() {
    const cursor = document.querySelector('.custom-cursor');
    
    if (!cursor) return;
    
    // Hide cursor on mobile or if user prefers reduced motion
    if (window.innerWidth <= 768 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        cursor.style.display = 'none';
        return;
    }
    
    // Track mouse position
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Check if hovering over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-badge, .social-icon, .contact-item');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.classList.add('hovering');
        });
        
        element.addEventListener('mouseleave', function() {
            cursor.classList.remove('hovering');
        });
    });
}

// Scroll animations - minimal
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(function(element) {
        observer.observe(element);
    });
}

// Smooth scrolling for navigation links
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Form handling
function initFormHandling() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        
        // Here you would normally send the data to a server
        // For now, we'll just show an alert
        alert('Thank you for your message! (Note: This is a demo - form data is not actually sent)');
        
        // Reset the form
        contactForm.reset();
    });
}

// Add smooth scroll behavior to the portfolio container
window.addEventListener('wheel', function(e) {
    // This helps with the smooth scrolling experience
    // The CSS scroll-snap-type handles the snap-to-section behavior
}, { passive: true });

// Add active state to navigation based on scroll position
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let currentSection = '';
    
    sections.forEach(function(section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(function(link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
});

// Minimal effects - removed complex parallax and mouse effects
function initParallaxEffects() {
    // Smooth parallax-ish 3D scroll effect using requestAnimationFrame + easing
    const container = document.querySelector('.portfolio-container');
    const profile = document.querySelector('.profile-image-container');
    const arrows = document.querySelector('.decorative-arrows');
    const heroLeft = document.querySelector('.hero-left');
    const heroRight = document.querySelector('.hero-right');

    // small guard if elements don't exist
    if (!container) return;

    // disable native scroll-snap on larger screens for smoother experience
    if (window.innerWidth > 768) {
        try { document.documentElement.style.scrollSnapType = 'none'; } catch (e) {}
    }

    let targetScroll = window.scrollY || window.pageYOffset;
    let currentScroll = targetScroll;

    window.addEventListener('scroll', () => {
        targetScroll = window.scrollY || window.pageYOffset;
    }, { passive: true });

    // Basic lerp
    const lerp = (a, b, n) => (1 - n) * a + n * b;

    function rafLoop() {
        currentScroll = lerp(currentScroll, targetScroll, 0.08);

        // apply transforms (tuned to be subtle)
        const t = currentScroll;

        if (profile) {
            // move profile image slightly slower than scroll for depth
            profile.style.transform = `translateY(${t * -0.06}px) translateZ(0)`;
        }

        if (arrows) {
            // very subtle movement + tiny rotation for playful 3D feel
            arrows.style.transform = `translateY(${t * -0.03}px) rotateZ(${t * 0.0006}rad)`;
        }

        if (heroLeft) {
            heroLeft.style.transform = `translateY(${t * -0.02}px)`;
            heroLeft.style.zIndex = 3;
        }

        if (heroRight) {
            heroRight.style.transform = `translateY(${t * -0.015}px)`;
            heroRight.style.zIndex = 2;
        }

        // Optional: apply small parallax to any project images (nice depth when scrolling)
        document.querySelectorAll('.project-image-wrapper').forEach((el, i) => {
            // use element position to modulate effect so items near viewport move less
            const rect = el.getBoundingClientRect();
            const offset = (rect.top - window.innerHeight / 2) / (window.innerHeight);
            const depth = 6; // reduce depth value for subtlety
            el.style.transform = `translateY(${offset * depth}px)`;
        });

        requestAnimationFrame(rafLoop);
    }

    // set will-change to hint browser for better performance
    [profile, arrows, heroLeft, heroRight].forEach(el => {
        if (el) el.style.willChange = 'transform';
    });

    requestAnimationFrame(rafLoop);
}

function initMouseEffects() {
    // Removed for minimal animations
}

function initStaggeredAnimations() {
    // Removed for minimal animations
}

// Navbar scroll effect - keeps it centered and follows scroll
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Keep navbar centered horizontally
        navbar.style.left = '50%';
        navbar.style.transform = 'translateX(-50%)';
        
        // Enhance visibility when scrolled
        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 14, 26, 0.95)';
            navbar.style.boxShadow = '0 12px 40px rgba(99, 102, 241, 0.3), 0 0 0 1px rgba(99, 102, 241, 0.3) inset';
            navbar.style.borderColor = 'rgba(99, 102, 241, 0.4)';
        } else {
            navbar.style.background = 'rgba(10, 14, 26, 0.9)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(99, 102, 241, 0.2) inset';
            navbar.style.borderColor = 'rgba(99, 102, 241, 0.2)';
        }
        
        // Smooth show/hide on scroll direction
        if (currentScroll > lastScroll && currentScroll > 200) {
            navbar.style.opacity = '0.7';
            navbar.style.transform = 'translateX(-50%) translateY(-10px)';
        } else {
            navbar.style.opacity = '1';
            navbar.style.transform = 'translateX(-50%) translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
}

// Typing effect removed for minimal animations
function initTypingEffect() {
    // Removed for minimal animations
}

// Add ripple effect to buttons
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button, .cta-button, .view-all-button, .submit-button, .download-cv');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});