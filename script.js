/* ==========================================================
   ༒🆁🅰🅹🅰༒ [A.S-TECH ADMIN] — Interactive Web3 Space Script
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initSpaceCanvas();
  initTypingSlogan();
  initNavbar();
  initLogoSwitcher();
  initRevealAndCounters();
  initProjectFilters();
  initProjectModal();
  initCopyButtons();
  initTiltCards();
  initContactForm();
  initBackToTop();

  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

/* ----------------------------------------------------------
   0. ROTATING / TYPING CRYPTO SLOGAN STRIP IN HERO
   ---------------------------------------------------------- */
function initTypingSlogan() {
  const el = document.getElementById('typingSlogan');
  if (!el) return;

  const slogans = [
    'KEEP LEARNING. KEEP EARNING.',
    'Learn Today. Earn Tomorrow. Freedom Forever.',
    'Bear or Bull, Keep Building.',
    'Small Steps. Big Bags.',
    'Stay Early. Earning More.',
    'Hodl Your Dreams. Build Your Freedom.',
  ];

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = slogans[0];
    return;
  }

  let sIdx = 0;
  let cIdx = slogans[0].length;
  let deleting = true;

  function step() {
    const current = slogans[sIdx];
    if (!deleting) {
      cIdx++;
      el.textContent = current.slice(0, cIdx);
      if (cIdx >= current.length) {
        deleting = true;
        setTimeout(step, 2200);
        return;
      }
      setTimeout(step, 46);
    } else {
      cIdx--;
      el.textContent = current.slice(0, cIdx);
      if (cIdx <= 0) {
        deleting = false;
        sIdx = (sIdx + 1) % slogans.length;
        setTimeout(step, 260);
        return;
      }
      setTimeout(step, 24);
    }
  }

  // Keep the opening slogan visible immediately on load before rotating
  setTimeout(step, 2500);
}

/* ----------------------------------------------------------
   1. INTERACTIVE WEB3 SPACE CONSTELLATION CANVAS
   ---------------------------------------------------------- */
function initSpaceCanvas() {
  const canvas = document.getElementById('spaceCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let particles = [];
  let stars = [];
  const mouse = { x: -9999, y: -9999 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createScene();
  }

  function createScene() {
    const isMobile = width < 768;
    const nodeCount = isMobile ? 20 : Math.min(60, Math.max(24, Math.floor((width * height) / 25000)));
    const starCount = isMobile ? 35 : Math.min(95, Math.max(40, Math.floor((width * height) / 16000)));

    particles = Array.from({ length: nodeCount }, () => {
      const isGold = Math.random() < 0.34;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        r: Math.random() * 2 + 1.1,
        gold: isGold,
      };
    });

    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.2 + 0.3,
      alpha: Math.random() * 0.65 + 0.2,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function draw(time) {
    ctx.clearRect(0, 0, width, height);

    // Subtle twinkling background stars
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const twinkle = prefersReduced ? s.alpha : s.alpha * (0.65 + 0.35 * Math.sin(time * 0.0014 + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(3)})`;
      ctx.fill();
    }

    // Drifting Web3 constellation nodes
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReduced) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
      }

      // Connect nearby nodes
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 135) {
          const opacity = (1 - dist / 135) * 0.2;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          if (p.gold && q.gold) {
            ctx.strokeStyle = `rgba(245, 197, 66, ${(opacity * 1.15).toFixed(3)})`;
          } else {
            ctx.strokeStyle = `rgba(0, 198, 255, ${opacity.toFixed(3)})`;
          }
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Subtle line to cursor
      const mdx = p.x - mouse.x;
      const mdy = p.y - mouse.y;
      const mdist = Math.hypot(mdx, mdy);
      if (mdist < 160) {
        const mAlpha = (1 - mdist / 160) * 0.34;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(245, 197, 66, ${mAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      // Node dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? 'rgba(255, 226, 138, 0.78)' : 'rgba(56, 189, 248, 0.75)';
      ctx.fill();
    }

    if (!prefersReduced) {
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  resize();
  requestAnimationFrame(draw);
}

/* ----------------------------------------------------------
   2. NAVBAR & MOBILE MENU
   ---------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function onScroll() {
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    }

    let current = '';
    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        current = sec.id;
      }
    });

    links.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ----------------------------------------------------------
   3. HERO LOGO SWITCHER (Channel Logo <-> Personal Logo)
   ---------------------------------------------------------- */
function initLogoSwitcher() {
  const buttons = document.querySelectorAll('.switch-btn');
  const channelImg = document.getElementById('emblemChannel');
  const personalImg = document.getElementById('emblemPersonal');
  const core = document.getElementById('emblemCore');
  const miniLogo = document.getElementById('secondaryMiniLogo');
  const miniTitle = document.getElementById('secondaryBadgeTitle');
  const miniSub = document.getElementById('secondaryBadgeSub');

  if (!buttons.length || !channelImg || !personalImg) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });

      const showChannel = target === 'channel';
      channelImg.classList.toggle('active', showChannel);
      personalImg.classList.toggle('active', !showChannel);
      if (core) core.dataset.active = target;

      if (miniLogo) {
        miniLogo.src = showChannel ? 'assets/personal-logo-clean.png' : 'assets/channel-logo.jpg';
        miniLogo.style.borderRadius = showChannel ? '0' : '8px';
      }
      if (miniTitle) {
        miniTitle.textContent = showChannel ? 'TEAM A.S TECH' : 'ASTECH EARNING';
      }
      if (miniSub) {
        miniSub.textContent = showChannel ? 'EST. 2019 • ODISHA' : 'OFFICIAL @ASTECHOFFER';
      }
    });
  });
}

/* ----------------------------------------------------------
   4. SCROLL REVEAL & COUNTER ANIMATIONS
   ---------------------------------------------------------- */
function initRevealAndCounters() {
  const reveals = document.querySelectorAll('.reveal');
  const counters = document.querySelectorAll('.counter');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -18px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    counters.forEach((el) => counterObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
    counters.forEach((el) => {
      el.textContent = (el.dataset.target || '0') + (el.dataset.suffix || '');
    });
  }
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target || '0', 10);
  const suffix = el.dataset.suffix || '';
  if (!target) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = `${target}${suffix}`;
    return;
  }

  const start = target > 1000 ? target - 7 : Math.max(1, target - 3);
  const duration = 560;
  const startTime = performance.now();

  function tick(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (target - start) * eased);
    el.textContent = `${current}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = `${target}${suffix}`;
    }
  }

  requestAnimationFrame(tick);
}

/* ----------------------------------------------------------
   5. PROJECT CATEGORY FILTER
   ---------------------------------------------------------- */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
        if (match) {
          card.classList.add('visible');
        }
      });
    });
  });
}

/* ----------------------------------------------------------
   6. PROJECT DETAILS MODAL
   ---------------------------------------------------------- */
const PROJECT_DATA = {
  aptos: {
    tag: 'LAYER 1 • MOVE LANGUAGE',
    title: 'APTOS',
    handle: '@Aptos',
    twitter: 'https://x.com/Aptos',
    twitterLabel: 'FOLLOW @APTOS ON X ↗',
    secondaryUrl: 'https://x.com/AptosLabs',
    secondaryLabel: 'FOLLOW @APTOSLABS ↗',
    desc: 'Aptos is a high-performance Move-based Layer 1 built for reliability, scalability, and low latency. Tracked closely from early testnet stages and shared with the @astechoffer community.',
    highlights: [
      'Early testnet exploration & ecosystem onboarding',
      'Shared step-by-step wallet & dApp guides on @astechoffer',
      'Focus on Move smart-contract apps & community updates',
    ],
  },
  arbitrum: {
    tag: 'LAYER 2 • OPTIMISTIC ROLLUP',
    title: 'ARBITRUM',
    handle: '@arbitrum',
    twitter: 'https://x.com/arbitrum',
    twitterLabel: 'FOLLOW @ARBITRUM ON X ↗',
    desc: 'Arbitrum scales Ethereum with faster transactions and lower gas fees while inheriting Ethereum security. Explored extensively during early Odyssey quests, bridges, and DeFi growth.',
    highlights: [
      'Early Ethereum Layer-2 bridging & DeFi ecosystem experience',
      'Tracked major Arbitrum campaigns & community initiatives',
      'Regular educational breakdowns posted for channel members',
    ],
  },
  sui: {
    tag: 'LAYER 1 • OBJECT-CENTRIC MOVE',
    title: 'SUI',
    handle: '@SuiNetwork',
    twitter: 'https://x.com/SuiNetwork',
    twitterLabel: 'FOLLOW @SUINETWORK ON X ↗',
    desc: 'Sui is a next-gen Layer 1 designed around parallel execution and object-centric digital assets. Followed from devnet/testnet waves with timely guides shared for early adopters.',
    highlights: [
      'Devnet & testnet wallet setup, faucets & interaction guides',
      'Early coverage of Sui DeFi, NFTs & ecosystem launches',
      'Ongoing updates curated for Web3 learners on @astechoffer',
    ],
  },
  solana: {
    tag: 'LAYER 1 • HIGH-SPEED SVM',
    title: 'SOLANA',
    handle: '@solana',
    twitter: 'https://x.com/solana',
    twitterLabel: 'FOLLOW @SOLANA ON X ↗',
    desc: 'Solana powers ultra-fast, low-cost decentralized finance, consumer apps, and Web3 culture. Explored early protocols, wallets, and community-driven opportunities across the ecosystem.',
    highlights: [
      'Hands-on exploration of fast Solana DeFi & Web3 apps',
      'Early ecosystem project tracking & risk-aware insights',
      'Shared key updates & tutorials with @astechoffer followers',
    ],
  },
  optimism: {
    tag: 'LAYER 2 • OP STACK SUPERCHAIN',
    title: 'OPTIMISM',
    handle: '@Optimism',
    twitter: 'https://x.com/Optimism',
    twitterLabel: 'FOLLOW @OPTIMISM ON X ↗',
    desc: 'Optimism is a fast, low-cost Ethereum Layer-2 rollup powering the OP Stack Superchain ecosystem. Explored early quests, bridging tools, DeFi apps, and community updates.',
    highlights: [
      'Early Optimism Quest campaigns & Layer-2 bridging experience',
      'Tracked OP Stack Superchain launches & ecosystem news',
      'Shared step-by-step guides & reminders on @astechoffer',
    ],
  },
  starknet: {
    tag: 'LAYER 2 • STARK ZK-ROLLUP',
    title: 'STARKNET',
    handle: '@Starknet',
    twitter: 'https://x.com/Starknet',
    twitterLabel: 'FOLLOW @STARKNET ON X ↗',
    desc: 'Starknet is a decentralized validity-rollup scaling Ethereum with STARK cryptographic proofs and Cairo smart contracts. Followed closely from early wallet & testnet stages.',
    highlights: [
      'Hands-on early testnet wallet setup & dApp exploration',
      'Tracked STARK ZK ecosystem milestones & community updates',
      'Curated practical Web3 tutorials for @astechoffer members',
    ],
  },
  zksync: {
    tag: 'LAYER 2 • ZK ERA ROLLUP',
    title: 'ZKSYNC',
    handle: '@zksync',
    twitter: 'https://x.com/zksync',
    twitterLabel: 'FOLLOW @ZKSYNC ON X ↗',
    desc: 'zkSync is a zero-knowledge Ethereum Layer-2 designed for fast, affordable transactions and native account abstraction. Explored early Era bridges, DEXs, and community campaigns.',
    highlights: [
      'Early zkSync Era bridging, swap & DeFi ecosystem tracking',
      'Monitored zero-knowledge L2 launches & security tips',
      'Shared timely updates & DYOR checklists on @astechoffer',
    ],
  },
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const dismissBtn = document.getElementById('modalDismiss');
  const titleEl = document.getElementById('modalTitle');
  const tagEl = document.getElementById('modalTag');
  const handleEl = document.getElementById('modalHandle');
  const descEl = document.getElementById('modalDesc');
  const hlEl = document.getElementById('modalHighlights');
  const twitterBtn = document.getElementById('modalTwitterBtn');
  const secondaryBtn = document.getElementById('modalSecondaryBtn');

  if (!modal) return;

  function openModal(key) {
    const data = PROJECT_DATA[key];
    if (!data) return;

    tagEl.textContent = data.tag;
    titleEl.textContent = data.title;
    handleEl.textContent = data.handle;
    descEl.textContent = data.desc;

    hlEl.innerHTML = data.highlights
      .map((item) => `<div class="modal-hl-item"><span class="gold-spark">✦</span><span>${item}</span></div>`)
      .join('');

    twitterBtn.href = data.twitter;
    twitterBtn.innerHTML = `<span class="btn-shine" aria-hidden="true"></span>${data.twitterLabel}`;

    if (data.secondaryUrl) {
      secondaryBtn.style.display = 'inline-flex';
      secondaryBtn.href = data.secondaryUrl;
      secondaryBtn.textContent = data.secondaryLabel;
    } else {
      secondaryBtn.style.display = 'none';
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  closeBtn?.addEventListener('click', closeModal);
  dismissBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/* ----------------------------------------------------------
   7. COPY TO CLIPBOARD + TOAST
   ---------------------------------------------------------- */
let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy || '';
      const label = btn.dataset.label || 'COPIED';
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = value;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      showToast(`${label}: ${value.toUpperCase()}`);
    });
  });
}

/* ----------------------------------------------------------
   8. SUBTLE 3D TILT EFFECT (DESKTOP POINTERS)
   ---------------------------------------------------------- */
function initTiltCards() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotX = (-y * 5.5).toFixed(2);
      const rotY = (x * 5.5).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-2px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ----------------------------------------------------------
   9. CONTACT FORM (OPENS CLEAN MAILTO DRAFT)
   ---------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const topic = document.getElementById('subject').value;
    const msg = document.getElementById('message').value.trim();

    const subject = encodeURIComponent(`[RAJA WEB3] ${topic} — from ${name}`);
    const body = encodeURIComponent(
      `Hi RAJA WEB3,\n\n${msg}\n\n—\nFrom: ${name}\nSent via RAJA WEB3 Portfolio`
    );

    window.location.href = `mailto:anubhabaswainraja@gmail.com?subject=${subject}&body=${body}`;
    showToast('OPENING YOUR EMAIL APP...');
  });
}

/* ----------------------------------------------------------
   10. BACK TO TOP
   ---------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
