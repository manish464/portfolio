document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // Initialize Particle.js
    particlesJS('particles-js', {
        "particles": {
            "number": {
                "value": 80,
                "density": {
                    "enable": true,
                    "value_area": 800
                }
            },
            "color": {
                "value": "#6c5ce7"
            },
            "shape": {
                "type": "circle",
                "stroke": {
                    "width": 0,
                    "color": "#000000"
                },
                "polygon": {
                    "nb_sides": 5
                }
            },
            "opacity": {
                "value": 0.5,
                "random": false,
                "anim": {
                    "enable": false,
                    "speed": 1,
                    "opacity_min": 0.1,
                    "sync": false
                }
            },
            "size": {
                "value": 3,
                "random": true,
                "anim": {
                    "enable": false,
                    "speed": 40,
                    "size_min": 0.1,
                    "sync": false
                }
            },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#6c5ce7",
                "opacity": 0.4,
                "width": 1
            },
            "move": {
                "enable": true,
                "speed": 2,
                "direction": "none",
                "random": false,
                "straight": false,
                "out_mode": "out",
                "bounce": false,
                "attract": {
                    "enable": false,
                    "rotateX": 600,
                    "rotateY": 1200
                }
            }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": {
                "onhover": {
                    "enable": true,
                    "mode": "grab"
                },
                "onclick": {
                    "enable": true,
                    "mode": "push"
                },
                "resize": true
            },
            "modes": {
                "grab": {
                    "distance": 140,
                    "line_linked": {
                        "opacity": 1
                    }
                },
                "bubble": {
                    "distance": 400,
                    "size": 40,
                    "duration": 2,
                    "opacity": 8,
                    "speed": 3
                },
                "repulse": {
                    "distance": 200,
                    "duration": 0.4
                },
                "push": {
                    "particles_nb": 4
                },
                "remove": {
                    "particles_nb": 2
                }
            }
        },
        "retina_detect": true
    });

    // Magnetic Buttons Effect
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    
    magneticButtons.forEach(button => {
        const btnText = button.querySelector('.btn-text');
        const magneticArea = button.querySelector('.magnetic-area');
        
        button.addEventListener('mousemove', (e) => {
            const position = button.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            btnText.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            magneticArea.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        button.addEventListener('mouseout', () => {
            btnText.style.transform = 'translate(0, 0)';
            magneticArea.style.transform = 'translate(0, 0)';
        });
    });

    // Typing Animation
    const typingText = document.querySelector('.typing-text');
    const professions = ['AI Engineer', 'Data Scientist', 'Web Developer', 'Quick Learner'];
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isEnd = false;

    function type() {
        const currentProfession = professions[professionIndex];
        
        if (isDeleting) {
            typingText.textContent = currentProfession.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentProfession.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentProfession.length) {
            isEnd = true;
            isDeleting = true;
            setTimeout(type, 1500);
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex++;
            if (professionIndex === professions.length) {
                professionIndex = 0;
            }
            setTimeout(type, 500);
        } else {
            const typingSpeed = isDeleting ? 100 : 200;
            setTimeout(type, typingSpeed);
        }
    }

    // Start typing animation after 1 second
    setTimeout(() => {
        typingText.style.opacity = '1';
        type();
    }, 1000);

    // Animate elements on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.text-slide-up, .name-animate, .info-item, .timeline-item, .project-card, .skill-progress, .circle-fill, .cert-card, .hobby-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                if (element.classList.contains('text-slide-up')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                } else if (element.classList.contains('name-animate')) {
                    element.style.opacity = '1';
                } else if (element.classList.contains('info-item')) {
                    if (element.classList.contains('slide-in-left')) {
                        element.style.animation = 'slideInLeft 0.8s ease forwards';
                    } else {
                        element.style.animation = 'slideInRight 0.8s ease forwards';
                    }
                } else if (element.classList.contains('timeline-item') || element.classList.contains('project-card') || element.classList.contains('cert-card') || element.classList.contains('hobby-card')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                } else if (element.classList.contains('skill-progress')) {
                    const width = element.getAttribute('data-width');
                    element.style.width = width;
                } else if (element.classList.contains('circle-fill')) {
                    const value = element.parentElement.parentElement.getAttribute('data-value');
                    element.style.strokeDasharray = `${value}, 100`;
                }
            }
        });
    };

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load

    // Experience Slider
    const sliderTrack = document.querySelector('.slider-track');
    const sliderItems = document.querySelectorAll('.slider-item');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');
    let currentSlide = 0;
    const itemWidth = sliderItems[0].offsetWidth + 30; // width + gap

    function updateSlider() {
        sliderTrack.style.transform = `translateX(-${currentSlide * itemWidth}px)`;
    }

    nextBtn.addEventListener('click', () => {
        if (currentSlide < sliderItems.length - 1) {
            currentSlide++;
        } else {
            currentSlide = 0;
        }
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        if (currentSlide > 0) {
            currentSlide--;
        } else {
            currentSlide = sliderItems.length - 1;
        }
        updateSlider();
    });

    // Initialize animations for elements already in view
    const textSlideUp = document.querySelector('.text-slide-up');
    const nameAnimate = document.querySelector('.name-animate');
    
    setTimeout(() => {
        textSlideUp.style.opacity = '1';
        textSlideUp.style.transform = 'translateY(0)';
        
        setTimeout(() => {
            nameAnimate.style.opacity = '1';
        }, 500);
    }, 500);

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link on scroll
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 300) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});
// Animate progress bars on scroll
document.addEventListener('DOMContentLoaded', function() {
  const progressFill = document.querySelector('.progress-fill');
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      progressFill.style.width = '75%';
    }
  });
  observer.observe(document.querySelector('.progress-container'));
});

// 3D Card Flip Effect
document.querySelectorAll('.edu-card').forEach(card => {
  card.addEventListener('click', function() {
    this.classList.toggle('flipped');
  });
});

// Initialize AOS for scroll animations
AOS.init({
  duration: 800,
  easing: 'ease-in-out'
});


// Update your script.js with these additions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS for scroll animations
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
    });

    // Add hover effect to hobby cards
    const hobbyCards = document.querySelectorAll('.hobby-card');
    hobbyCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const wave = card.querySelector('.hobby-wave');
            wave.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', () => {
            const wave = card.querySelector('.hobby-wave');
            wave.style.transition = 'transform 0.5s ease, height 0.3s ease 0.2s';
        });
    });

    // Enhanced magnetic button effect
    const magneticButtons = document.querySelectorAll('.magnetic-btn');
    magneticButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            button.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            
            const magneticArea = button.querySelector('.magnetic-area');
            magneticArea.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0)';
            const magneticArea = button.querySelector('.magnetic-area');
            magneticArea.style.transform = 'translate(0, 0)';
        });
    });
});

// Skills Animation - WORKING FIXED VERSION
document.addEventListener('DOMContentLoaded', function() {
    // Animate skills when they come into view
    const animateSkills = () => {
        // Animate progress bars
        document.querySelectorAll('.skill-progress').forEach(progress => {
            const rect = progress.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100 && rect.bottom >= 0) {
                const value = progress.getAttribute('data-value');
                progress.style.setProperty('--progress-width', value + '%');
                progress.classList.add('animate');
                
                // Animate the percentage text
                const valueElement = progress.closest('.skill-card').querySelector('.skill-value');
                if (valueElement) {
                    animateValue(valueElement, 0, value, 1500);
                }
            }
        });
        
        // Animate circle charts
        document.querySelectorAll('.skill-circle-container').forEach(circle => {
            const rect = circle.getBoundingClientRect();
            if (rect.top < window.innerHeight - 100 && rect.bottom >= 0) {
                const value = circle.getAttribute('data-value');
                const circleFill = circle.querySelector('.circle-fill');
                circleFill.style.setProperty('--circle-value', value);
                circleFill.classList.add('animate');
                
                // Animate the percentage text
                const percentElement = circle.querySelector('.skill-percent');
                if (percentElement) {
                    animateValue(percentElement, 0, value, 1500);
                }
            }
        });
    };
    
    // Helper function to animate values
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value + '%';
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    
    // Run on load and scroll
    animateSkills();
    window.addEventListener('scroll', animateSkills);
    
    // Trigger animations immediately if already in view
    setTimeout(animateSkills, 500);
});





const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        }, 100);
    });
// Change cursor on hover
    const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .nav-link, .social-icon, .filter-btn, .tab-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('cursor-hover');
            cursorFollower.classList.add('cursor-follower-hover');
        });
        
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('cursor-hover');
            cursorFollower.classList.remove('cursor-follower-hover');
        });
    });