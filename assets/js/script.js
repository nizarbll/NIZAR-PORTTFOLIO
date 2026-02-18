/**
 * Nizar Baloubali - Interaction Engine v2
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. DUAL CURSOR SYSTEM
    const cursor = document.createElement('div');
    const follower = document.createElement('div');
    cursor.id = 'cursor';
    follower.id = 'cursor-follower';
    document.body.appendChild(cursor);
    document.body.appendChild(follower);

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    function animateFollower() {
        followerX += (mouseX - followerX - 20) * 0.1;
        followerY += (mouseY - followerY - 20) * 0.1;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // Cursor Interactions
    const interactives = document.querySelectorAll('a, button, .project-item');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(4)';
            follower.style.transform = 'scale(1.5)';
            follower.style.borderColor = '#fff';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            follower.style.transform = 'scale(1)';
            follower.style.borderColor = 'rgba(255,255,255,0.2)';
        });
    });

    // 2. SCROLL REVEAL
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 3. NEURAL NETWORK MINI-GAME
    const canvas = document.getElementById('game-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        const particleCount = 40;

        function resize() {
            width = canvas.offsetWidth;
            height = canvas.offsetHeight;
            canvas.width = width;
            canvas.height = height;
        }
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1;
                this.vy = (Math.random() - 0.5) * 1;
                this.radius = 2;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                // Mouse attraction
                let dx = mouseX - this.x - canvas.getBoundingClientRect().left;
                let dy = mouseY - this.y - canvas.getBoundingClientRect().top;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    this.x += dx * 0.01;
                    this.y += dy * 0.01;
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = '#fff';
                ctx.fill();
            }
        }

        for (let i = 0; i < particleCount; i++) particles.push(new Particle());

        canvas.addEventListener('mousedown', () => {
            particles.forEach(p => {
                p.vx += (Math.random() - 0.5) * 20;
                p.vy += (Math.random() - 0.5) * 20;
            });
        });

        function loop() {
            ctx.clearRect(0, 0, width, height);
            particles.forEach((p, i) => {
                p.update();
                p.draw();
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2));
                    if (dist < 100) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(255,255,255, ${1 - dist / 100})`;
                        ctx.stroke();
                    }
                }
            });
            requestAnimationFrame(loop);
        }
        loop();
    }

    // 4. TYPING EFFECT ENGINE (Multi-instance)
    function initTyping(element) {
        if (!element) return;

        // Safety: Prevent multiple overlapping instances
        if (element.typingTimer) clearTimeout(element.typingTimer);

        const lines = element.getAttribute('data-lines').split(';');
        let lineIdx = 0, charIdx = 0, isDeleting = false;

        function type() {
            const current = lines[lineIdx];
            if (!current) return;

            element.textContent = isDeleting ? current.substring(0, charIdx--) : current.substring(0, charIdx++);

            if (!isDeleting && charIdx > current.length) {
                isDeleting = true;
                element.typingTimer = setTimeout(type, 3000); // 3s pause at end
            } else if (isDeleting && charIdx < 0) {
                isDeleting = false;
                lineIdx = (lineIdx + 1) % lines.length;
                element.typingTimer = setTimeout(type, 1000); // 1s between lines
            } else {
                // Balanced pace
                const pace = isDeleting ? 80 : 180;
                element.typingTimer = setTimeout(type, pace);
            }
        }
        type();
    }

    // Initialize all typing elements
    document.querySelectorAll('[data-lines]').forEach(el => initTyping(el));

    // 5. CYBER-DISPLAY SYSTEM (Manual Only)
    const displaySystem = document.querySelector('.project-display-system');
    if (displaySystem) {
        const slides = document.querySelectorAll('.project-slide');
        const dots = document.querySelectorAll('.nav-dot');
        let currentIdx = 0;

        function showProject(index) {
            // Glitch effect on transition
            displaySystem.classList.add('glitch-transition');
            setTimeout(() => displaySystem.classList.remove('glitch-transition'), 400);

            // Update visible slide
            slides.forEach(s => s.classList.remove('active'));
            dots.forEach(d => d.classList.remove('active'));

            slides[index].classList.add('active');
            dots[index].classList.add('active');
            currentIdx = index;

            // Re-trigger slow typing
            const title = slides[index].querySelector('.project-title');
            if (title) {
                title.textContent = '';
                initTyping(title);
            }
        }

        // Arrow Navigation
        const prevBtn = document.getElementById('prevProject');
        const nextBtn = document.getElementById('nextProject');

        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                let prevIdx = (currentIdx - 1 + slides.length) % slides.length;
                showProject(prevIdx);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                let nextIdx = (currentIdx + 1) % slides.length;
                showProject(nextIdx);
            });
        }

        // Project change ONLY on clicking status dots
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                const idx = parseInt(dot.getAttribute('data-index'));
                if (idx !== currentIdx) showProject(idx);
            });
        });
    }

    // Dashboard Speed Animation (Car Gauge)
    const speedEl = document.getElementById('dashSpeed');
    const needleEl = document.getElementById('gaugeNeedle');
    const fillEl = document.getElementById('gaugeFill');

    if (speedEl && needleEl && fillEl) {
        setInterval(() => {
            // Speed between 50 and 950 Mbps
            const speed = Math.floor(Math.random() * (950 - 50) + 50);

            // Update Text
            speedEl.innerHTML = `${speed} <span class="dash-unit">Mbps</span>`;

            // Calculate Angle
            // Max speed 1000 Mbps = 270deg (full arc)
            const percentage = speed / 1000;
            const angle = percentage * 270;

            // Update Needle Rotation (Start at -135deg)
            const needleRot = -135 + angle;
            needleEl.style.transform = `translateX(-50%) rotate(${needleRot}deg)`;

            // Update Fill Gradient
            fillEl.style.setProperty('--fill-deg', `${angle}deg`);
        }, 3000);
    }

    // 6. MOBILE MENU TOGGLE
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('mobile-active');
            // Prevent scrolling when menu is open
            document.body.style.overflow = navLinks.classList.contains('mobile-active') ? 'hidden' : 'auto';
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('mobile-active');
                document.body.style.overflow = 'auto';
            });
        });
    }
});
