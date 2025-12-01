// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Mobile Menu Toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links li a');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Toggle icon
    const icon = menuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Theme Switcher
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('i');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if (body.classList.contains('dark-theme')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Close mobile menu when a link is clicked
navLinksItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = menuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Typing Effect
const typeEffect = document.querySelector('.type-effect');
const words = ['Web Developer', 'AI Enthusiast', 'Student'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        typeEffect.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typeEffect.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }
    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? 100 : 200);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    type();
    setSkillBarWidths();
});

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Active Link on Scroll
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').includes(current)) {
            item.classList.add('active');
        }
    });
});

// Reveal Animation on Scroll
const revealElements = document.querySelectorAll('.skill-bar, .project-card, .contact-item, .about-text');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initial styles for reveal elements
revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'all 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);

// Skill Bar Width Animation
function setSkillBarWidths() {
    const skillMap = {
        html: '95%',
        css: '90%',
        js: '85%',
        react: '80%',
        php: '75%',
        comm: '90%',
        team: '85%',
        problem: '95%',
        create: '85%'
    };
    Object.entries(skillMap).forEach(([cls, width]) => {
        const el = document.querySelector(`.skill-bar .bar span.${cls}`);
        if (el) {
            el.style.width = width;
        }
    });
}
// Trigger once on load
revealOnScroll();

// Three.js 3D Background Animation
function initThreeJS() {
    const container = document.getElementById('canvas-container');
    if (!container) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);
    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;
    const posArray = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x2563eb,
        transparent: true,
        opacity: 0.8,
    });
    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);
    camera.position.z = 3;
    let mouseX = 0;
    let mouseY = 0;
    document.addEventListener('mousemove', event => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });
    function animate() {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.001;
        if (mouseX > 0) {
            particlesMesh.rotation.x = mouseY * 0.00008;
            particlesMesh.rotation.y = mouseX * 0.00008;
        }
        renderer.render(scene, camera);
    }
    animate();
    window.addEventListener('resize', () => {
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}


document.addEventListener('DOMContentLoaded', initThreeJS);

// ============================================
// GSAP ANIMATIONS
// ============================================

// Initialize all GSAP animations
function initGSAPAnimations() {
    // Hero Section Animations - On Page Load
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    heroTimeline
        .from('.hero-content .subtitle', {
            opacity: 0,
            y: 30,
            duration: 0.8
        })
        .from('.hero-content h1', {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power4.out"
        }, "-=0.4")
        .from('.hero-content h3', {
            opacity: 0,
            y: 30,
            duration: 0.8
        }, "-=0.6")
        .from('.hero-content p', {
            opacity: 0,
            y: 30,
            duration: 0.8
        }, "-=0.5")
        .from('.hero-btns .btn', {
            opacity: 0,
            y: 20,
            stagger: 0.2,
            duration: 0.6
        }, "-=0.4")
        .from('.social-links a', {
            opacity: 0,
            scale: 0,
            stagger: 0.1,
            duration: 0.5
        }, "-=0.3")
        .from('.hero-img .img-container', {
            opacity: 0,
            scale: 0.8,
            duration: 1,
            ease: "back.out(1.7)"
        }, "-=1");

    // Navbar Animation
    gsap.from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Section Title Animations
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title.querySelector('h2'), {
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power3.out"
        });

        gsap.from(title.querySelector('.line'), {
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            width: 0,
            duration: 0.8,
            delay: 0.3,
            ease: "power2.out"
        });
    });

    // About Section Animations
    gsap.from('.about-text h3', {
        scrollTrigger: {
            trigger: '.about-text',
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 30,
        duration: 0.8
    });

    gsap.from('.about-text p', {
        scrollTrigger: {
            trigger: '.about-text',
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 20,
        stagger: 0.2,
        duration: 0.8,
        delay: 0.2
    });

    gsap.from('.info-item', {
        scrollTrigger: {
            trigger: '.info-list',
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 30,
        stagger: 0.15,
        duration: 0.6,
        delay: 0.3
    });

    // Timeline Items Animation (Education & Experience)
    gsap.utils.toArray('.timeline-item').forEach((item, index) => {
        const isEven = index % 2 === 0;

        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            x: isEven ? -100 : 100,
            duration: 1,
            ease: "power3.out"
        });

        // Animate timeline icon
        gsap.from(item.querySelector('.timeline-icon'), {
            scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            scale: 0,
            duration: 0.5,
            delay: 0.3,
            ease: "back.out(2)"
        });

        // Animate timeline logo
        const logo = item.querySelector('.timeline-logo');
        if (logo) {
            gsap.from(logo, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                scale: 0,
                rotation: 360,
                duration: 0.8,
                delay: 0.5,
                ease: "back.out(1.7)"
            });
        }
    });

    // Skills Section Animations
    gsap.utils.toArray('.skills-column').forEach((column, index) => {
        gsap.from(column.querySelector('.skills-title'), {
            scrollTrigger: {
                trigger: column,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 30,
            duration: 0.8
        });

        const skillBars = column.querySelectorAll('.skill-bar');
        skillBars.forEach((bar, i) => {
            // Animate skill bar container
            gsap.from(bar, {
                scrollTrigger: {
                    trigger: bar,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                },
                opacity: 0,
                x: index === 0 ? -50 : 50,
                duration: 0.6,
                delay: i * 0.1
            });

            // Animate skill bar fill
            const barFill = bar.querySelector('.bar span');
            if (barFill) {
                gsap.from(barFill, {
                    scrollTrigger: {
                        trigger: bar,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    },
                    width: 0,
                    duration: 1.5,
                    delay: 0.3 + (i * 0.1),
                    ease: "power2.out"
                });
            }
        });
    });

    // Projects Section Animations
    gsap.utils.toArray('.project-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            scale: 0.9,
            duration: 0.8,
            delay: index * 0.15,
            ease: "power3.out"
        });

        // Add hover animation enhancement
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -15,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.15)",
                duration: 0.3,
                ease: "power2.out"
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                boxShadow: "0 5px 15px rgba(0, 0, 0, 0.05)",
                duration: 0.3,
                ease: "power2.out"
            });
        });
    });

    // Contact Section Animations
    gsap.from('.contact-item', {
        scrollTrigger: {
            trigger: '.contact-info',
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: -50,
        stagger: 0.2,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-form',
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        x: 50,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from('.contact-map', {
        scrollTrigger: {
            trigger: '.contact-map',
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.3,
        ease: "power3.out"
    });

    // Form Fields Animation
    gsap.utils.toArray('.form-group').forEach((group, index) => {
        gsap.from(group, {
            scrollTrigger: {
                trigger: '.contact-form',
                start: "top 75%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.5 + (index * 0.1),
            ease: "power2.out"
        });
    });

    // Footer Animation
    gsap.from('footer', {
        scrollTrigger: {
            trigger: 'footer',
            start: "top 90%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 30,
        duration: 0.8
    });

    // Parallax Effect for Hero Background
    gsap.to('#canvas-container', {
        scrollTrigger: {
            trigger: '.hero',
            start: "top top",
            end: "bottom top",
            scrub: 1
        },
        y: 200,
        opacity: 0.3
    });

    // Smooth scroll behavior
    gsap.utils.toArray('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: targetElement,
                        offsetY: 70
                    },
                    ease: "power3.inOut"
                });
            }
        });
    });
}

// Initialize GSAP animations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initGSAPAnimations();
});
