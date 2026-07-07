/* ==========================================================================
   JAVASCRIPT CORE FUNCTIONS - KRUSHNA HAJARE PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // 1. PRELOADER
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
            setTimeout(() => {
                preloader.remove();
            }, 500);
        });

        // Backup in case load event takes too long
        setTimeout(() => {
            if (document.body.contains(preloader)) {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
                setTimeout(() => preloader.remove(), 500);
            }
        }, 3000);
    }

    // 2. THEME MANAGER (DARK / LIGHT MODE)
    const themeToggle = document.getElementById('theme-toggle');
    const toggleIcon = themeToggle ? themeToggle.querySelector('i') : null;
    const currentTheme = localStorage.getItem('theme');

    // Helper to set theme
    const setTheme = (theme) => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        if (toggleIcon) {
            if (theme === 'dark') {
                toggleIcon.className = 'fa-solid fa-sun';
            } else {
                toggleIcon.className = 'fa-solid fa-moon';
            }
        }
    };

    // Initialize theme based on preference or local storage
    if (currentTheme) {
        setTheme(currentTheme);
    } else {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setTheme(systemPrefersDark ? 'dark' : 'light');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme');
            setTheme(activeTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // 3. STICKY NAVBAR & SCROLL PROGRESS INDICATOR
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScrollEffects = () => {
        const scrollY = window.scrollY;
        const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Nav
        if (navbar) {
            if (scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Scroll Progress Bar
        if (scrollProgress && documentHeight > 0) {
            const scrollPercent = (scrollY / documentHeight) * 100;
            scrollProgress.style.width = `${scrollPercent}%`;
        }

        // Back to Top Button visibility
        if (backToTopBtn) {
            if (scrollY > 500) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    };

    window.addEventListener('scroll', handleScrollEffects);
    handleScrollEffects(); // Run on init

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // 4. MOBILE HAMBURGER MENU
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const toggleMenu = () => {
        if (hamburger && navMenu) {
            const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', !isOpen);
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('overflow-hidden'); // Lock scroll when open
        }
    };

    if (hamburger) {
        hamburger.addEventListener('click', toggleMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu && navMenu.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // 5. HERO TYPEWRITER ANIMATION
    const typewriterElement = document.getElementById('typewriter');
    const roles = [
        'Full Stack Developer',
        'MERN Stack Developer',
        'AI Developer',
        'Python Developer',
        'Robotics Enthusiast',
        'Software Engineer'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const runTypewriter = () => {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        // Logic check
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500; // Pause before typing next word
        }

        setTimeout(runTypewriter, typingSpeed);
    };

    if (typewriterElement) {
        runTypewriter();
    }

    // 6. CUSTOM GLOWING MOUSE CURSOR (Desktop only)
    const cursorGlow = document.getElementById('cursor-glow');
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches;

    if (cursorGlow && !isTouchDevice) {
        document.body.addEventListener('mousemove', (e) => {
            cursorGlow.style.opacity = '1';
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
        });

        document.body.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }

    // 7. INTERSECTION OBSERVERS: Scroll Reveals, Stats Counter, Skill Progress Bars
    
    // Configs
    const revealOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    // Generic Scroll Reveal Observer
    const scrollRevealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal, .timeline-item');
    revealElements.forEach(el => scrollRevealObserver.observe(el));

    // Active Section Link Highlighter
    const sectionObserverOptions = {
        threshold: 0.3,
        rootMargin: '-20% 0px -60% 0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, sectionObserverOptions);

    const sections = document.querySelectorAll('section');
    sections.forEach(sec => sectionObserver.observe(sec));

    // Stats Counter Animator
    let statsAnimated = false;
    const statsSection = document.querySelector('.about-stats');

    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isDecimal = counter.getAttribute('data-decimal') === 'true';
            const countTo = target;
            const duration = 2000; // 2 seconds
            let startTime = null;

            const updateCount = (currentTime) => {
                if (!startTime) startTime = currentTime;
                const progress = Math.min((currentTime - startTime) / duration, 1);
                
                let currentValue = progress * countTo;
                
                if (isDecimal) {
                    counter.textContent = currentValue.toFixed(2);
                } else {
                    counter.textContent = Math.floor(currentValue);
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    counter.textContent = isDecimal ? target.toFixed(2) : target + '+';
                }
            };
            requestAnimationFrame(updateCount);
        });
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                animateCounters();
                statsAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // Skills Progress Bar Animator
    const skillBarsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.progress-bar-fill');
                fills.forEach(fill => {
                    const pct = fill.getAttribute('data-percentage');
                    fill.style.width = `${pct}%`;
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    const skillCategories = document.querySelectorAll('.skills-category-card');
    skillCategories.forEach(cat => skillBarsObserver.observe(cat));


    // 8. CONTACT FORM VALIDATION & HANDLING
    const contactForm = document.getElementById('contact-form');
    const successOverlay = document.getElementById('contact-success');
    const successClose = document.getElementById('success-close');

    // Input elements
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const subjectInput = document.getElementById('form-subject');
    const messageInput = document.getElementById('form-message');

    // Error message spans
    const nameError = document.getElementById('error-name');
    const emailError = document.getElementById('error-email');
    const subjectError = document.getElementById('error-subject');
    const messageError = document.getElementById('error-message');

    // Regular Expression for Email Validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Helper functions for class toggle
    const showError = (input, errorSpan, message) => {
        const group = input.closest('.form-group');
        group.classList.add('error');
        group.classList.remove('success');
        errorSpan.textContent = message;
        errorSpan.style.display = 'block';
    };

    const showSuccess = (input, errorSpan) => {
        const group = input.closest('.form-group');
        group.classList.add('success');
        group.classList.remove('error');
        errorSpan.style.display = 'none';
    };

    // Validation checks
    const validateName = () => {
        if (!nameInput) return true;
        const val = nameInput.value.trim();
        if (val === '') {
            showError(nameInput, nameError, 'Name is required.');
            return false;
        } else {
            showSuccess(nameInput, nameError);
            return true;
        }
    };

    const validateEmail = () => {
        if (!emailInput) return true;
        const val = emailInput.value.trim();
        if (val === '') {
            showError(emailInput, emailError, 'Email address is required.');
            return false;
        } else if (!emailRegex.test(val)) {
            showError(emailInput, emailError, 'Please enter a valid email address.');
            return false;
        } else {
            showSuccess(emailInput, emailError);
            return true;
        }
    };

    const validateSubject = () => {
        if (!subjectInput) return true;
        const val = subjectInput.value.trim();
        if (val === '') {
            showError(subjectInput, subjectError, 'Subject is required.');
            return false;
        } else {
            showSuccess(subjectInput, subjectError);
            return true;
        }
    };

    const validateMessage = () => {
        if (!messageInput) return true;
        const val = messageInput.value.trim();
        if (val === '') {
            showError(messageInput, messageError, 'Message cannot be empty.');
            return false;
        } else {
            showSuccess(messageInput, messageError);
            return true;
        }
    };

    // Attach real-time validation listeners
    if (nameInput) nameInput.addEventListener('input', validateName);
    if (emailInput) emailInput.addEventListener('input', validateEmail);
    if (subjectInput) subjectInput.addEventListener('input', validateSubject);
    if (messageInput) messageInput.addEventListener('input', validateMessage);

    // Form Submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Run all validations
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();

            if (isNameValid && isEmailValid && isSubjectValid && isMessageValid) {
                const submitBtn = contactForm.querySelector('.btn-submit');
                
                // Set loading status
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;

                // Disable inputs
                const inputs = contactForm.querySelectorAll('input, textarea');
                inputs.forEach(inp => inp.disabled = true);

                // Simulate server request (1.5 seconds)
                setTimeout(() => {
                    // Reset Button
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                    
                    // Re-enable inputs
                    inputs.forEach(inp => {
                        inp.disabled = false;
                        inp.value = ''; // Clear fields
                    });

                    // Remove validation colors
                    const groups = contactForm.querySelectorAll('.form-group');
                    groups.forEach(g => g.classList.remove('success', 'error'));

                    // Show success overlay
                    if (successOverlay) {
                        successOverlay.classList.add('show');
                    }
                }, 1500);
            }
        });
    }

    // Success overlay closer
    if (successClose && successOverlay) {
        successClose.addEventListener('click', () => {
            successOverlay.classList.remove('show');
        });
    }
});
