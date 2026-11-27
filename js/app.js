(() => {
    // ==========================================
    // 0. MATRIX RAIN CANVAS (DI LAYAR INTRO)
    // ==========================================
    const matrixCanvas = document.getElementById('matrix-canvas');
    const mCtx = matrixCanvas.getContext('2d');
    let matrixInterval;

    function initMatrix() {
        matrixCanvas.width = window.innerWidth;
        matrixCanvas.height = window.innerHeight;
        const chars = '01MARWANLARAVELPYTHONWMS2026';
        const fontSize = 14;
        const columns = Math.floor(matrixCanvas.width / fontSize);
        const drops = Array(columns).fill(1);

        clearInterval(matrixInterval);
        matrixInterval = setInterval(() => {
            mCtx.fillStyle = 'rgba(4, 4, 6, 0.08)';
            mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);
            mCtx.fillStyle = '#38bdf8';
            mCtx.font = `${fontSize}px JetBrains Mono, monospace`;

            for (let i = 0; i < drops.length; i++) {
                const text = chars[Math.floor(Math.random() * chars.length)];
                mCtx.fillText(text, i * fontSize, drops[i] * fontSize);
                if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        }, 45);
    }
    initMatrix();

    // ==========================================
    // 1. CONSTELLATION PARTICLE BACKGROUND
    // ==========================================
    const pCanvas = document.getElementById('particle-canvas');
    const pCtx = pCanvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };

    function resizeParticles() {
        pCanvas.width = window.innerWidth;
        pCanvas.height = window.innerHeight;
        particles = [];
        const count = Math.min(65, Math.floor((pCanvas.width * pCanvas.height) / 18000));
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * pCanvas.width,
                y: Math.random() * pCanvas.height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: Math.random() * 1.6 + 0.6
            });
        }
    }
    resizeParticles();
    window.addEventListener('resize', () => {
        initMatrix();
        resizeParticles();
    });

    function animateParticles() {
        pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > pCanvas.width) p.vx *= -1;
            if (p.y < 0 || p.y > pCanvas.height) p.vy *= -1;

            pCtx.beginPath();
            pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            pCtx.fillStyle = 'rgba(56, 189, 248, 0.35)';
            pCtx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const p2 = particles[j];
                const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                if (dist < 115) {
                    pCtx.beginPath();
                    pCtx.strokeStyle = `rgba(56, 189, 248, ${0.12 * (1 - dist / 115)})`;
                    pCtx.lineWidth = 0.7;
                    pCtx.moveTo(p.x, p.y);
                    pCtx.lineTo(p2.x, p2.y);
                    pCtx.stroke();
                }
            }

            if (mouse.x !== null) {
                const mDist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                if (mDist < 140) {
                    pCtx.beginPath();
                    pCtx.strokeStyle = `rgba(16, 185, 129, ${0.22 * (1 - mDist / 140)})`;
                    pCtx.lineWidth = 0.9;
                    pCtx.moveTo(p.x, p.y);
                    pCtx.lineTo(mouse.x, mouse.y);
                    pCtx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ==========================================
    // 2. BIOMETRIC HOLD-TO-UNLOCK INTRO GATEWAY
    // ==========================================
    const introScreen = document.getElementById('intro-screen');
    const reactorWrapper = document.querySelector('.reactor-wrapper');
    const biometricBtn = document.getElementById('biometric-btn');
    const quickEnterBtn = document.getElementById('quick-enter-btn');
    const unlockRing = document.getElementById('unlock-ring');
    const unlockPct = document.getElementById('unlock-pct');
    const gateBadge = document.getElementById('gate-badge');
    const gateInstruction = document.getElementById('gate-instruction');
    const unlockFlash = document.getElementById('unlock-flash');
    const replayBtn = document.getElementById('replay-intro');
    const portfolioMain = document.getElementById('portfolio-main');
    const gateTitle = document.getElementById('gate-title');

    const CIRCUMFERENCE = 377;
    let holdProgress = 0;
    let isHolding = false;
    let isUnlocked = false;
    let animFrameId = null;

    function setProgress(pct) {
        holdProgress = Math.max(0, Math.min(100, pct));
        const offset = CIRCUMFERENCE - (holdProgress / 100) * CIRCUMFERENCE;
        unlockRing.style.strokeDashoffset = offset;

        if (holdProgress === 0) {
            unlockPct.textContent = 'HOLD';
            gateBadge.textContent = 'SECURITY CLEARANCE REQUIRED';
        } else if (holdProgress < 100) {
            unlockPct.textContent = `${Math.floor(holdProgress)}%`;
            gateBadge.textContent = 'VERIFYING BIOMETRIC IDENTITY...';
        } else {
            unlockPct.textContent = 'OK ✔';
            gateBadge.textContent = 'ACCESS GRANTED';
        }
    }

    function updateReactorLoop() {
        if (isUnlocked) return;

        if (isHolding) {
            setProgress(holdProgress + 2.4);
            if (holdProgress >= 100) {
                completeUnlock();
                return;
            }
        } else if (holdProgress > 0) {
            setProgress(holdProgress - 3.2);
        }

        if (isHolding || holdProgress > 0) {
            animFrameId = requestAnimationFrame(updateReactorLoop);
        }
    }

    function startHold(e) {
        if (e) e.preventDefault();
        if (isUnlocked) return;
        isHolding = true;
        reactorWrapper.classList.add('is-holding');
        gateInstruction.textContent = 'Memindai identitas... jangan dilepas!';
        cancelAnimationFrame(animFrameId);
        animFrameId = requestAnimationFrame(updateReactorLoop);
    }

    function endHold() {
        if (isUnlocked) return;
        isHolding = false;
        reactorWrapper.classList.remove('is-holding');
        if (holdProgress < 100) {
            gateInstruction.textContent = 'Tahan tombol fingerprint di atas untuk memindai & masuk';
        }
    }

    function completeUnlock() {
        if (isUnlocked) return;
        isUnlocked = true;
        isHolding = false;
        setProgress(100);
        reactorWrapper.classList.remove('is-holding');
        gateInstruction.textContent = 'Akses Diterima — Membuka Workspace...';

        unlockFlash.classList.add('is-active');
        setTimeout(() => {
            introScreen.classList.add('is-dismissed');
            document.body.classList.remove('is-locked');
        }, 220);

        setTimeout(() => {
            unlockFlash.classList.remove('is-active');
            portfolioMain.classList.remove('portfolio-hidden');
            portfolioMain.classList.add('portfolio-ready');

            document.querySelectorAll('.reveal-item').forEach(el => {
                el.classList.add('is-visible');
            });

            triggerScramble(document.getElementById('scramble-name'));
            animateCounters();
        }, 420);
    }

    function resetLockScreen() {
        isUnlocked = false;
        isHolding = false;
        setProgress(0);
        gateInstruction.textContent = 'Tahan tombol fingerprint di atas untuk memindai & masuk';

        introScreen.classList.remove('is-dismissed');
        document.body.classList.add('is-locked');
        portfolioMain.classList.remove('portfolio-ready');
        portfolioMain.classList.add('portfolio-hidden');
        document.querySelectorAll('.reveal-item').forEach(el => el.classList.remove('is-visible'));
        triggerScramble(gateTitle);
    }

    biometricBtn.addEventListener('mousedown', startHold);
    biometricBtn.addEventListener('touchstart', startHold, { passive: false });
    window.addEventListener('mouseup', endHold);
    window.addEventListener('touchend', endHold);

    quickEnterBtn.addEventListener('click', completeUnlock);
    replayBtn.addEventListener('click', resetLockScreen);

    // ==========================================
    // 3. TOAST NOTIFICATION & COPY EMAIL
    // ==========================================
    const toastNotif = document.getElementById('toast-notif');
    const toastText = document.getElementById('toast-text');
    let toastTimer;

    function showToast(msg) {
        toastText.textContent = msg;
        toastNotif.classList.add('is-shown');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastNotif.classList.remove('is-shown');
        }, 2600);
    }

    const copyEmailBtn = document.getElementById('copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.dataset.email;
            navigator.clipboard?.writeText(email);
            showToast(`Email disalin: ${email}`);
        });
    }

    // ==========================================
    // 4. COMMAND PALETTE (CTRL+K / CMD+K)
    // ==========================================
    const cmdPalette = document.getElementById('cmd-palette');
    const paletteSearch = document.getElementById('palette-search');
    const openPaletteBtn = document.getElementById('open-palette-btn');

    window.openPalette = () => {
        cmdPalette.classList.add('is-open');
        paletteSearch.value = '';
        filterPalette('');
        setTimeout(() => paletteSearch.focus(), 80);
    };

    window.closePalette = () => cmdPalette.classList.remove('is-open');

    if (openPaletteBtn) openPaletteBtn.addEventListener('click', window.openPalette);
    cmdPalette.addEventListener('click', (e) => {
        if (e.target === cmdPalette) window.closePalette();
    });

    function filterPalette(q) {
        document.querySelectorAll('.palette-item').forEach(item => {
            const match = item.textContent.toLowerCase().includes(q.toLowerCase());
            item.style.display = match ? 'flex' : 'none';
        });
    }

    paletteSearch.addEventListener('input', (e) => filterPalette(e.target.value));

    document.querySelectorAll('.palette-item').forEach(item => {
        item.addEventListener('click', () => {
            const act = item.dataset.action;
            window.closePalette();
            if (act === 'wms') window.openModal();
            if (act === 'email') {
                const email = copyEmailBtn?.dataset.email || 'marwansetyadi21@gmail.com';
                navigator.clipboard?.writeText(email);
                showToast(`Email disalin: ${email}`);
            }
            if (act === 'github') window.open('https://github.com/Marwann-styd', '_blank');
            if (act === 'tiktok') window.open('https://www.tiktok.com/@know.mrwn', '_blank');
            if (act === 'lock') resetLockScreen();
        });
    });

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (isUnlocked) {
                cmdPalette.classList.contains('is-open') ? window.closePalette() : window.openPalette();
            }
        }
        if (e.key === 'Escape') {
            window.closePalette();
            window.closeModal();
        }
        if (e.key === 'Enter' && !isUnlocked) {
            completeUnlock();
        }
    });

    // ==========================================
    // 5. HACKER TEXT SCRAMBLE
    // ==========================================
    const scrambleEl = document.getElementById('scramble-name');
    const scrambleChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%';

    function triggerScramble(el) {
        if (!el) return;
        const original = el.dataset.value;
        let iteration = 0;
        clearInterval(el._interval);

        el._interval = setInterval(() => {
            el.textContent = original
                .split('')
                .map((char, idx) => {
                    if (char === ' ') return ' ';
                    if (idx < iteration) return original[idx];
                    return scrambleChars[Math.floor(Math.random() * scrambleChars.length)];
                })
                .join('');

            if (iteration >= original.length) {
                clearInterval(el._interval);
            }
            iteration += 1 / 2;
        }, 28);
    }

    triggerScramble(gateTitle);
    scrambleEl.addEventListener('mouseenter', () => triggerScramble(scrambleEl));

    // ==========================================
    // 6. ANIMATED STAT COUNTERS
    // ==========================================
    function animateCounters() {
        document.querySelectorAll('.counter').forEach(counter => {
            const target = +counter.dataset.target;
            let current = 0;
            const step = Math.max(1, Math.ceil(target / 30));
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = current;
                }
            }, 30);
        });
    }

    // ==========================================
    // 7. ROLE TYPEWRITER EFFECT
    // ==========================================
    const roles = [
        "Full-Stack Web Developer (Laravel)",
        "Python & Automation Enthusiast",
        "Network & Cloud Infrastructure Learner",
        "Informatics Engineering Student"
    ];
    const roleEl = document.getElementById('role-typewriter');
    let roleIdx = 0;
    let charIdx = 0;
    let isDeleting = false;

    function typeRole() {
        const current = roles[roleIdx];
        if (isDeleting) {
            roleEl.textContent = current.substring(0, charIdx - 1);
            charIdx--;
        } else {
            roleEl.textContent = current.substring(0, charIdx + 1);
            charIdx++;
        }

        let speed = isDeleting ? 32 : 60;
        if (!isDeleting && charIdx === current.length) {
            speed = 1800;
            isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
            isDeleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            speed = 320;
        }
        setTimeout(typeRole, speed);
    }
    typeRole();

    // ==========================================
    // 8. DUAL CURSOR, SCROLL BAR & 3D CARD TILT
    // ==========================================
    const cursorAura = document.getElementById('cursor-aura');
    const cursorDot = document.getElementById('cursor-dot');
    const scrollProgress = document.getElementById('scroll-progress');

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        if (cursorAura) {
            cursorAura.style.left = `${e.clientX}px`;
            cursorAura.style.top = `${e.clientY}px`;
        }
        if (cursorDot) {
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
        }
    });

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    });

    document.querySelectorAll('.bento-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -2.4;
            const rotateY = ((x - centerX) / centerX) * 2.4;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // ==========================================
    // 9. MAGNETIC BUTTONS & LIVE CLOCK
    // ==========================================
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.2}px, ${y * 0.25}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    function updateClock() {
        const now = new Date();
        const shortOpt = { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', hour12: false };
        const fullOpt = { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };

        const shortStr = new Intl.DateTimeFormat('id-ID', shortOpt).format(now);
        const fullStr = new Intl.DateTimeFormat('id-ID', fullOpt).format(now);

        const liveClock = document.getElementById('live-clock');
        const introClock = document.getElementById('intro-clock');
        if (liveClock) liveClock.textContent = `Bandung, ID • ${shortStr} WIB`;
        if (introClock) introClock.textContent = `${fullStr} WIB`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // ==========================================
    // 10. INTERACTIVE MINI TERMINAL & MODAL TABS
    // ==========================================
    const output = document.getElementById('terminal-output');
    const input = document.getElementById('terminal-input');

    const commands = {
        help: "Perintah tersedia: <span class='text-sky-400'>whoami</span>, <span class='text-sky-400'>stack</span>, <span class='text-sky-400'>kp</span>, <span class='text-sky-400'>contact</span>, <span class='text-sky-400'>clear</span>",
        whoami: "Marwan Setyadi — Mahasiswa Teknik Informatika, fokus di Laravel Web App, Python & Infrastruktur Jaringan.",
        stack: "Backend: Laravel, PHP 8, SQLite/MySQL | Scripting: Python | Infra: MikroTik, OpenWrt, Linux.",
        kp: "Finished Goods WMS — PT Indofood CBP Sukses Makmur Tbk (Divisi Noodle, Padalarang). Fitur: RBAC 4 Role, Transaksi IN/OUT/MOVE, 2D Rack & Bad Stock.",
        contact: "Email: marwansetyadi@gmail.com | GitHub: github.com/marwansetyadi | TikTok: @marwansetyadi"
    };

    window.runCmd = function(cmdRaw) {
        const cmd = cmdRaw.trim().toLowerCase();
        if (!cmd) return;

        if (cmd === 'clear') {
            output.innerHTML = '';
            return;
        }

        const cmdLine = document.createElement('div');
        cmdLine.innerHTML = `<span class="text-emerald-400">$</span> <span class="text-sky-400">${cmd}</span>`;
        output.appendChild(cmdLine);

        const resLine = document.createElement('div');
        resLine.className = 'text-zinc-400 pl-2';
        resLine.innerHTML = commands[cmd] || `Command '${cmd}' tidak ditemukan. Ketik <span class='text-sky-400'>help</span>.`;
        output.appendChild(resLine);

        output.scrollTop = output.scrollHeight;
    };

    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
            window.runCmd(input.value);
            input.value = '';
        }
    });

    const wmsModal = document.getElementById('wms-modal');
    window.openModal = () => wmsModal.classList.add('is-open');
    window.closeModal = () => wmsModal.classList.remove('is-open');
    wmsModal.addEventListener('click', (e) => {
        if (e.target === wmsModal) window.closeModal();
    });

    window.switchModalTab = (tab) => {
        const archContent = document.getElementById('tab-content-arch');
        const flowContent = document.getElementById('tab-content-flow');
        const archBtn = document.getElementById('tab-btn-arch');
        const flowBtn = document.getElementById('tab-btn-flow');

        if (tab === 'arch') {
            archContent.classList.remove('hidden');
            flowContent.classList.add('hidden');
            archBtn.classList.add('is-active');
            flowBtn.classList.remove('is-active');
        } else {
            flowContent.classList.remove('hidden');
            archContent.classList.add('hidden');
            flowBtn.classList.add('is-active');
            archBtn.classList.remove('is-active');
        }
    };
})();
