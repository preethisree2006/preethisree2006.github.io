document.addEventListener('DOMContentLoaded', () => {
    /* --- Typing Animation --- */
    const typingSub = document.getElementById('typing-sub');
    const professions = [
        "Aspiring Data Scientist",
        "Machine Learning Enthusiast",
        "Python Developer",
        "AI Research Student"
    ];
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentProf = professions[professionIndex];

        if (isDeleting) {
            typingSub.textContent = currentProf.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingSub.textContent = currentProf.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentProf.length) {
            isDeleting = true;
            typeSpeed = 1500; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();

    /* --- Mobile Menu Toggle --- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-links a');
    const indicator = document.querySelector('.nav-indicator');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    function updateIndicator(element) {
        if (!element || !indicator) return;
        const left = element.offsetLeft;
        const width = element.offsetWidth;
        indicator.style.transform = `translateX(${left}px)`;
        indicator.style.width = `${width}px`;
    }

    // Initialize indicator on the active link
    const initialActive = document.querySelector('.nav-links a.active');
    setTimeout(() => updateIndicator(initialActive), 100);

    // Lava lamp hover effect
    links.forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            updateIndicator(e.target);
        });

        link.addEventListener('click', (e) => {
            links.forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
            updateIndicator(e.target);

            // Close mobile menu on click
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Reset to active link when leaving the nav
    navLinks.addEventListener('mouseleave', () => {
        const activeLink = document.querySelector('.nav-links a.active');
        updateIndicator(activeLink);
    });

    // Scroll spy logic
    const sections = document.querySelectorAll('section.section, section.hero');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });
        if (!current && scrollY < 300) {
            current = 'home';
        }

        let linkFound = false;
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
                linkFound = true;
                if (!navLinks.matches(':hover')) {
                    updateIndicator(link);
                }
            }
        });
    });

    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-links a.active');
        updateIndicator(activeLink);
    });

    /* --- Navbar Scroll Effect --- */
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* --- Back to Top Visibility --- */
    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* --- Scroll Reveal Animation --- */
    const revealElements = document.querySelectorAll('[data-reveal]');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');

                // If it's a stats card, trigger counter
                if (entry.target.querySelector('.counter')) {
                    animateCounters(entry.target);
                }

                // If it's a skill category, trigger skill bars
                if (entry.target.classList.contains('skill-category')) {
                    animateSkillBars(entry.target);
                }

                // revealObserver.unobserve(entry.target); // Optional: keep observing for repeat
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    /* --- Animate Counters --- */
    function animateCounters(parent) {
        const counters = parent.querySelectorAll('.counter');
        counters.forEach(counter => {
            if (counter.classList.contains('counted')) return;
            counter.classList.add('counted');

            const target = +counter.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // ~60fps

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = current.toFixed(target % 1 === 0 ? 0 : 2);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }

    /* --- Animate Skill Bars --- */
    function animateSkillBars(parent) {
        const bars = parent.querySelectorAll('.bar');
        bars.forEach(bar => {
            // Read target width from style attribute if set, or other source
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
                bar.style.transition = 'width 1.5s ease-out';
            }, 100);
        });
    }

    /* --- Certificate Filtering --- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const certItems = document.querySelectorAll('.cert-item');

    function filterCertificates(filter) {
        if (!filter) return;
        certItems.forEach(item => {
            const category = item.getAttribute('data-category');
            if (filter === category) {
                item.style.display = 'block';
                setTimeout(() => item.style.opacity = '1', 50);
            } else {
                item.style.opacity = '0';
                setTimeout(() => item.style.display = 'none', 300);
            }
        });
    }

    const initialFilter = document.querySelector('.filter-btn.active');
    if (initialFilter) {
        filterCertificates(initialFilter.getAttribute('data-filter'));
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCertificates(btn.getAttribute('data-filter'));
        });
    });

    /* --- Certificate Flip --- */
    certItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('flip');
        });
    });

    /* --- Form Submission & Validation with EmailJS --- */
    const contactForm = document.getElementById('contact-form');
    const attachmentInput = document.getElementById('attachment');
    const fileNameDisplay = document.getElementById('file-name');
    const formMessages = document.getElementById('form-messages');
    let submitBtn = document.getElementById('submit-btn');

    if (attachmentInput && fileNameDisplay) {
        attachmentInput.addEventListener('change', function () {
            if (this.files && this.files.length > 0) {
                const file = this.files[0];
                const maxSize = 5 * 1024 * 1024; // 5MB

                if (file.size > maxSize) {
                    showMessage('File exceeds 5MB limit!', 'error');
                    this.value = '';
                    fileNameDisplay.textContent = 'Upload File (Optional) - Max 5MB';
                } else {
                    fileNameDisplay.textContent = file.name;
                    formMessages.innerHTML = '';
                }
            } else {
                fileNameDisplay.textContent = 'Upload File (Optional) - Max 5MB';
            }
        });
    }

    function showMessage(msg, type) {
        if (formMessages) {
            formMessages.innerHTML = `<span class="msg-${type}">${msg}</span>`;
        }
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Honeypot validation for spam bots
            const honeypot = document.querySelector('input[name="_honeypot"]')?.value;
            if (honeypot) {
                return; // Spam detected, silently reject
            }

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            const fileInput = document.getElementById('attachment');

            // Basic validation
            if (!name || !email || !subject || !message) {
                showMessage('Please fill all required fields.', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            if (!submitBtn) submitBtn = contactForm.querySelector('button');
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            formMessages.innerHTML = '';

            try {
                let fileDetails = "No file attached.";
                let attachedBase64 = null;

                if (fileInput && fileInput.files.length > 0) {
                    const file = fileInput.files[0];
                    fileDetails = `File Name: ${file.name}\nSize: ${(file.size / 1024 / 1024).toFixed(2)} MB\nType: ${file.type}`;

                    attachedBase64 = await new Promise((resolve, reject) => {
                        const reader = new FileReader();
                        reader.onload = () => resolve(reader.result);
                        reader.onerror = error => reject(error);
                        reader.readAsDataURL(file);
                    });
                }

                const templateParams = {
                    name: name,
                    email: email,
                    title: subject,
                    message: message
                };

                // Conditionally add attachment if file exists
                if (attachedBase64) {
                    templateParams.my_attachment = attachedBase64;
                }

                const SERVICE_ID = 'service_zqln6un';
                const TEMPLATE_ID = 'template_g9ecjun';

                await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams);

                showMessage('Message sent successfully!', 'success');
                contactForm.reset();
                if (fileNameDisplay) fileNameDisplay.textContent = 'Upload File (Optional) - Max 5MB';

            } catch (error) {
                console.error('Email sending error:', error);
                showMessage('Failed to send message', 'error');
            } finally {
                submitBtn.innerHTML = originalBtnHtml;
                submitBtn.disabled = false;
            }
        });
    }

    /* --- Glitch Effect Variation --- */
    const glitchText = document.querySelector('.glitch-text');
    if (glitchText) {
        setInterval(() => {
            glitchText.style.textShadow = `
                ${Math.random() < 0.1 ? Math.random() * 5 : 0}px ${Math.random() < 0.1 ? Math.random() * 5 : 0}px var(--primary-color),
                ${Math.random() < 0.1 ? -Math.random() * 5 : 0}px ${Math.random() < 0.1 ? -Math.random() * 5 : 0}px var(--accent-color)
            `;
        }, 100);
    }

    /* --- Particle Starfield Background --- */
    const canvas = document.getElementById('starfield');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }

        window.addEventListener('resize', resize);
        resize();

        // Mouse movement listening
        window.addEventListener('mousemove', (e) => {
            targetX = (e.clientX - width / 2) * 0.05;
            targetY = (e.clientY - height / 2) * 0.05;
        });

        // Create particles
        for (let i = 0; i < 150; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                size: Math.random() * 1.5 + 0.5,
                baseX: Math.random() * width,
                baseY: Math.random() * height,
                speedX: (Math.random() - 0.5) * 0.2, // subtle ambient drift
                speedY: (Math.random() - 0.5) * 0.2
            });
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);

            // smooth mouse movement interaction
            mouseX += (targetX - mouseX) * 0.1;
            mouseY += (targetY - mouseY) * 0.1;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            particles.forEach(p => {
                // Background drift
                p.baseX += p.speedX;
                p.baseY += p.speedY;

                // Wrapping
                if (p.baseX > width + 50) p.baseX = -50;
                if (p.baseX < -50) p.baseX = width + 50;
                if (p.baseY > height + 50) p.baseY = -50;
                if (p.baseY < -50) p.baseY = height + 50;

                // Mouse parallax effect
                p.x = p.baseX - mouseX * p.size;
                p.y = p.baseY - mouseY * p.size;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.globalAlpha = p.size / 2; // subtle opacity variation
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        animate();
    }
});

/* --- Carousel --- */
const track = document.querySelector('.carousel-track');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

let scrollAmount = 0;

nextBtn.addEventListener('click', () => {
    scrollAmount += 320;
    track.style.transform = `translateX(-${scrollAmount}px)`;
});

prevBtn.addEventListener('click', () => {
    scrollAmount -= 320;
    if (scrollAmount < 0) scrollAmount = 0;
    track.style.transform = `translateX(-${scrollAmount}px)`;
});