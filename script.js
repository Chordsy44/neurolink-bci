/* ============================================
   NeuroLink BCI — Interactive Visualizations & UI
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    initBackgroundParticles();
    initNeuralArchitectureCanvas();
    initNavbar();
    initStatCounters();
    initScrollAnimations();
    initContactForm();
});

/* --- 1. Ambient Neural Particle Canvas --- */
function initBackgroundParticles() {
    const canvas = document.getElementById('neuralCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: null, y: null, radius: 150 };
    const particles = [];
    const particleCount = Math.min(85, Math.floor((width * height) / 16000));

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 2 + 1;
            this.isAccent = Math.random() > 0.7;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x !== null && mouse.y !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius && dist > 0) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 1.2;
                    this.y -= (dy / dist) * force * 1.2;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.isAccent ? 'rgba(123, 47, 247, 0.8)' : 'rgba(0, 212, 255, 0.8)';
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            const p1 = particles[i];
            p1.update();
            p1.draw();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

                if (dist < 140) {
                    const opacity = (1 - dist / 140) * 0.35;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${opacity})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* --- 2. Deep Neural Network Architecture Visualization --- */
function initNeuralArchitectureCanvas() {
    const canvas = document.getElementById('nnCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const layers = [
        { name: 'EEG Input', nodes: 6, color: '#00d4ff' },
        { name: 'CNN Encoder', nodes: 8, color: '#24b0ff' },
        { name: 'Latent Space', nodes: 5, color: '#5870ff' },
        { name: 'Transformer', nodes: 7, color: '#7b2ff7' },
        { name: 'Diffusion', nodes: 6, color: '#a855f7' },
        { name: 'Visual Output', nodes: 4, color: '#00d4ff' }
    ];

    let pulses = [];
    let nodePositions = [];

    function resize() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        computePositions(rect.width, rect.height);
    }

    function computePositions(w, h) {
        nodePositions = [];
        const padX = Math.max(60, w * 0.08);
        const usableW = w - padX * 2;
        const stepX = usableW / (layers.length - 1);

        layers.forEach((layer, li) => {
            const x = padX + li * stepX;
            const layerNodes = [];
            const topPad = 45;
            const bottomPad = 55;
            const usableH = h - topPad - bottomPad;
            const spacing = usableH / (layer.nodes + 1);

            for (let ni = 0; ni < layer.nodes; ni++) {
                layerNodes.push({
                    x,
                    y: topPad + spacing * (ni + 1),
                    color: layer.color,
                    phase: Math.random() * Math.PI * 2
                });
            }
            nodePositions.push({ name: layer.name, x, nodes: layerNodes, color: layer.color });
        });
    }

    function spawnPulse() {
        if (nodePositions.length < 2) return;
        const layerIdx = Math.floor(Math.random() * (nodePositions.length - 1));
        const fromList = nodePositions[layerIdx].nodes;
        const toList = nodePositions[layerIdx + 1].nodes;
        const from = fromList[Math.floor(Math.random() * fromList.length)];
        const to = toList[Math.floor(Math.random() * toList.length)];

        pulses.push({
            from,
            to,
            progress: 0,
            speed: 0.02 + Math.random() * 0.02,
            color: nodePositions[layerIdx + 1].color
        });
    }

    resize();
    window.addEventListener('resize', resize);

    let tick = 0;
    function render() {
        const rect = canvas.parentElement.getBoundingClientRect();
        const w = rect.width;
        const h = rect.height;
        ctx.clearRect(0, 0, w, h);
        tick += 0.03;

        // Connections
        for (let l = 0; l < nodePositions.length - 1; l++) {
            const current = nodePositions[l].nodes;
            const next = nodePositions[l + 1].nodes;
            current.forEach((n1) => {
                next.forEach((n2) => {
                    ctx.beginPath();
                    ctx.moveTo(n1.x, n1.y);
                    ctx.lineTo(n2.x, n2.y);
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
                    ctx.lineWidth = 1;
                    ctx.stroke();
                });
            });
        }

        // Signal pulses
        if (Math.random() < 0.35) spawnPulse();
        pulses = pulses.filter((p) => p.progress <= 1);

        pulses.forEach((p) => {
            p.progress += p.speed;
            const x = p.from.x + (p.to.x - p.from.x) * p.progress;
            const y = p.from.y + (p.to.y - p.from.y) * p.progress;

            ctx.beginPath();
            ctx.arc(x, y, 3, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
        });

        // Nodes and labels
        nodePositions.forEach((layer) => {
            layer.nodes.forEach((node) => {
                const pulseScale = 1 + Math.sin(tick + node.phase) * 0.15;
                ctx.beginPath();
                ctx.arc(node.x, node.y, 6 * pulseScale, 0, Math.PI * 2);
                ctx.fillStyle = '#0f0f1a';
                ctx.fill();
                ctx.lineWidth = 2;
                ctx.strokeStyle = node.color;
                ctx.stroke();
            });

            ctx.font = '500 11px "JetBrains Mono", monospace';
            ctx.fillStyle = '#8888a0';
            ctx.textAlign = 'center';
            ctx.fillText(layer.name, layer.x, h - 18);
        });

        requestAnimationFrame(render);
    }

    render();
}

/* --- 3. Navbar Scroll & Mobile Toggle --- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }
}

/* --- 4. Hero Stat Counters --- */
function initStatCounters() {
    const stats = document.querySelectorAll('.stat-number');
    if (!stats.length) return;

    const animateCounter = (el) => {
        const target = parseInt(el.dataset.target, 10);
        const duration = 1600;
        const startTime = performance.now();

        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(eased * target);
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target;
            }
        }

        requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.4 }
    );

    stats.forEach((stat) => observer.observe(stat));
}

/* --- 5. Scroll Reveal Animations --- */
function initScrollAnimations() {
    const elements = document.querySelectorAll('[data-aos]');
    if (!elements.length) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.delay || '0', 10);
                    setTimeout(() => {
                        entry.target.classList.add('aos-animate');
                    }, delay);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
}

/* --- 6. Contact Form Submission --- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const btn = form.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;

        btn.disabled = true;
        btn.innerHTML = `<span>Signal Received — Thanks, ${escapeHTML(name || 'Friend')}!</span>`;

        setTimeout(() => {
            form.reset();
            btn.disabled = false;
            btn.innerHTML = originalHTML;
        }, 3500);
    });
}

function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
