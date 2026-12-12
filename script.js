document.addEventListener('DOMContentLoaded', () => {
    /* --- Typing Animation --- */
    const typingSub = document.getElementById('typing-sub');
    const roles = [
        'Full-Stack Web Developer',
        'AI & Machine Learning Enthusiast',
        'Cybersecurity Tool Builder',
        'CSE Undergraduate'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeRole() {
        if (!typingSub) return;
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingSub.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSub.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? 45 : 90;
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            delay = 1600;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            delay = 450;
        }

        setTimeout(typeRole, delay);
    }

    typeRole();

    /* --- Mobile Menu & Nav Indicator --- */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-links a');
    const indicator = document.querySelector('.nav-indicator');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });
    }

    function updateIndicator(element) {
        if (!element || !indicator) return;
        indicator.style.transform = `translateX(${element.offsetLeft}px)`;
        indicator.style.width = `${element.offsetWidth}px`;
    }

    const initialActive = document.querySelector('.nav-links a.active');
    setTimeout(() => updateIndicator(initialActive), 120);

    links.forEach(link => {
        link.addEventListener('mouseenter', (e) => {
            updateIndicator(e.currentTarget);
        });

        link.addEventListener('click', (e) => {
            links.forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');
            updateIndicator(e.currentTarget);

            if (navLinks && hamburger) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    });

    if (navLinks) {
        navLinks.addEventListener('mouseleave', () => {
            const activeLink = document.querySelector('.nav-links a.active');
            updateIndicator(activeLink);
        });
    }

    /* --- Scroll Spy, Navbar State & Back to Top --- */
    const sections = document.querySelectorAll('section.section, section.hero');
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('back-to-top');

    function handleScroll() {
        const scrollPos = window.scrollY;

        if (navbar) {
            navbar.classList.toggle('scrolled', scrollPos > 50);
        }

        if (backToTop) {
            backToTop.classList.toggle('show', scrollPos > 500);
        }

        let current = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            if (scrollPos >= sectionTop) {
                current = section.getAttribute('id') || current;
            }
        });

        links.forEach(link => {
            const matches = link.getAttribute('href') === `#${current}`;
            link.classList.toggle('active', matches);
            if (matches && navLinks && !navLinks.matches(':hover')) {
                updateIndicator(link);
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', () => {
        const activeLink = document.querySelector('.nav-links a.active');
        updateIndicator(activeLink);
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* --- Scroll Reveal Animation --- */
    const revealElements = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('revealed'));
    }

    /* --- Moments Drag Carousel & Flip Cards --- */
    const slider = document.getElementById('moments-carousel');
    if (slider) {
        let isDown = false;
        let startX = 0;
        let scrollLeft = 0;
        let moved = false;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            moved = false;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });

        slider.addEventListener('mouseleave', () => {
            isDown = false;
        });

        slider.addEventListener('mouseup', () => {
            isDown = false;
        });

        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 1.8;
            if (Math.abs(walk) > 6) moved = true;
            slider.scrollLeft = scrollLeft - walk;
        });

        const toggleCards = slider.querySelectorAll('.toggle-card');
        toggleCards.forEach(card => {
            card.addEventListener('click', () => {
                if (moved) return;
                toggleCards.forEach(c => {
                    if (c !== card) c.classList.remove('is-flipped');
                });
                card.classList.toggle('is-flipped');
            });
        });
    }

    /* --- Certificate Modal (Dynamic for Pending Uploads) --- */
    const certModal = document.getElementById('cert-modal');
    const certTriggers = document.querySelectorAll('.cert-modal-trigger');
    const closeCertBtn = document.getElementById('cert-modal-close');
    const okCertBtn = document.getElementById('cert-modal-ok');
    const certBackdrop = document.getElementById('cert-modal-backdrop');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certModalIssuer = document.getElementById('cert-modal-issuer');
    const certModalDesc = document.getElementById('cert-modal-desc');
    const certModalRepo = document.getElementById('cert-modal-repo');
    const certModalRepoLabel = document.getElementById('cert-modal-repo-label');

    function setModalOpen(open) {
        if (!certModal) return;
        certModal.classList.toggle('open', open);
        certModal.setAttribute('aria-hidden', String(!open));
        document.body.style.overflow = open ? 'hidden' : '';
    }

    certTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            if (certModalTitle) certModalTitle.textContent = trigger.dataset.certTitle || 'Certificate';
            if (certModalIssuer) certModalIssuer.textContent = trigger.dataset.certIssuer || '';
            if (certModalDesc) certModalDesc.textContent = trigger.dataset.certDesc || '';
            if (certModalRepo) {
                const repoUrl = trigger.dataset.certRepo;
                if (repoUrl) {
                    certModalRepo.href = repoUrl;
                    certModalRepo.style.display = 'inline-flex';
                    if (certModalRepoLabel) {
                        certModalRepoLabel.textContent = trigger.dataset.certRepoLabel || 'View Repository';
                    }
                } else {
                    certModalRepo.style.display = 'none';
                }
            }
            setModalOpen(true);
        });
    });
    if (closeCertBtn) {
        closeCertBtn.addEventListener('click', () => setModalOpen(false));
    }
    if (okCertBtn) {
        okCertBtn.addEventListener('click', () => setModalOpen(false));
    }
    if (certBackdrop) {
        certBackdrop.addEventListener('click', () => setModalOpen(false));
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && certModal && certModal.classList.contains('open')) {
            setModalOpen(false);
        }
    });

    /* --- Form Submission & Validation with EmailJS --- */
    const contactForm = document.getElementById('contact-form');
    const attachmentInput = document.getElementById('attachment');
    const fileNameDisplay = document.getElementById('file-name');
    const formMessages = document.getElementById('form-messages');
    let submitBtn = document.getElementById('submit-btn');

    function showMessage(msg, type) {
        if (formMessages) {
            formMessages.innerHTML = `<span class="msg-${type}">${msg}</span>`;
        }
    }

    if (attachmentInput && fileNameDisplay) {
        attachmentInput.addEventListener('change', function () {
            if (this.files && this.files.length > 0) {
                const file = this.files[0];
                const maxSize = 5 * 1024 * 1024;

                if (file.size > maxSize) {
                    showMessage('File exceeds 5MB limit!', 'error');
                    this.value = '';
                    fileNameDisplay.textContent = 'Upload File (Optional) - Max 5MB';
                } else {
                    fileNameDisplay.textContent = file.name;
                    if (formMessages) formMessages.innerHTML = '';
                }
            } else {
                fileNameDisplay.textContent = 'Upload File (Optional) - Max 5MB';
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const honeypot = document.querySelector('input[name="_honeypot"]')?.value;
            if (honeypot) return;

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();
            const fileInput = document.getElementById('attachment');

            if (!name || !email || !subject || !message) {
                showMessage('Please fill all required fields.', 'error');
                return;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('Please enter a valid email address.', 'error');
                return;
            }

            if (!submitBtn) submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            if (formMessages) formMessages.innerHTML = '';

            try {
                let attachedBase64 = null;

                if (fileInput && fileInput.files.length > 0) {
                    const file = fileInput.files[0];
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
                showMessage('Failed to send message. Please try emailing directly.', 'error');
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
                ${Math.random() < 0.1 ? Math.random() * 4 : 0}px ${Math.random() < 0.1 ? Math.random() * 4 : 0}px var(--primary-color),
                ${Math.random() < 0.1 ? -Math.random() * 4 : 0}px ${Math.random() < 0.1 ? -Math.random() * 4 : 0}px var(--accent-color)
            `;
        }, 120);
    }

    /* --- Particle Starfield Background --- */
    const canvas = document.getElementById('starfield');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = 0;
        let height = 0;
        const particles = [];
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

        window.addEventListener('mousemove', (e) => {
            targetX = (e.clientX - width / 2) * 0.05;
            targetY = (e.clientY - height / 2) * 0.05;
        }, { passive: true });

        for (let i = 0; i < 140; i++) {
            const bx = Math.random() * width;
            const by = Math.random() * height;
            particles.push({
                x: bx,
                y: by,
                size: Math.random() * 1.5 + 0.5,
                baseX: bx,
                baseY: by,
                speedX: (Math.random() - 0.5) * 0.2,
                speedY: (Math.random() - 0.5) * 0.2
            });
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);

            mouseX += (targetX - mouseX) * 0.1;
            mouseY += (targetY - mouseY) * 0.1;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
            particles.forEach(p => {
                p.baseX += p.speedX;
                p.baseY += p.speedY;

                if (p.baseX > width + 50) p.baseX = -50;
                if (p.baseX < -50) p.baseX = width + 50;
                if (p.baseY > height + 50) p.baseY = -50;
                if (p.baseY < -50) p.baseY = height + 50;

                p.x = p.baseX - mouseX * p.size;
                p.y = p.baseY - mouseY * p.size;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.globalAlpha = p.size / 2;
                ctx.fill();
            });

            requestAnimationFrame(animate);
        }

        animate();
    }
});
