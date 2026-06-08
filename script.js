// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const backToTop = document.getElementById('backToTop');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

// ===== NAVBAR SCROLL EFFECT =====
let lastScroll = 0;

function handleNavScroll() {
  if (!navbar) return;
  const scrollY = window.scrollY;
  
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScroll = scrollY;
}

window.addEventListener('scroll', handleNavScroll, { passive: true });

// ===== ACTIVE NAV LINK (page-based) =====
function setActiveNavLink() {
  const currentPage = document.body.getAttribute('data-page') || 'home';
  
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('data-nav') === currentPage) {
      a.classList.add('active');
    }
  });

  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('data-nav') === currentPage) {
      a.classList.add('active');
    }
  });
}

setActiveNavLink();

// ===== MOBILE MENU =====
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
  });
}

function closeMobileMenu() {
  if (hamburger) hamburger.classList.remove('active');
  if (mobileMenu) mobileMenu.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== BACK TO TOP =====
function handleBackToTop() {
  if (!backToTop) return;
  if (window.scrollY > 500) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

window.addEventListener('scroll', handleBackToTop, { passive: true });

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== LIGHTBOX =====
const lightboxVideo = document.getElementById('lightboxVideo');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentLightboxElement = null;

function openLightbox(src, isVideo = false, element = null) {
  if (!lightbox) return;
  currentLightboxElement = element;
  
  if (isVideo) {
    if (lightboxImg) lightboxImg.style.display = 'none';
    if (lightboxVideo) {
      lightboxVideo.style.display = 'block';
      lightboxVideo.src = src;
      lightboxVideo.play();
    }
  } else {
    if (lightboxVideo) {
      lightboxVideo.style.display = 'none';
      lightboxVideo.pause();
      lightboxVideo.src = '';
    }
    if (lightboxImg) {
      lightboxImg.style.display = 'block';
      lightboxImg.src = src;
    }
  }
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  updateLightboxNav();
}

function updateLightboxNav() {
  if (!currentLightboxElement || !lightboxPrev || !lightboxNext) return;
  
  lightboxPrev.style.display = currentLightboxElement.previousElementSibling ? 'flex' : 'none';
  lightboxNext.style.display = currentLightboxElement.nextElementSibling ? 'flex' : 'none';
}

function navigateLightbox(direction) {
  if (!currentLightboxElement) return;
  const nextEl = direction === 1 ? currentLightboxElement.nextElementSibling : currentLightboxElement.previousElementSibling;
  
  if (nextEl && (nextEl.classList.contains('brand-image') || nextEl.classList.contains('portfolio-card'))) {
    const img = nextEl.querySelector('img');
    const video = nextEl.querySelector('video');
    if (img) openLightbox(img.src, false, nextEl);
    if (video) openLightbox(video.src, true, nextEl);
  }
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  if (lightboxVideo) {
    lightboxVideo.pause();
    lightboxVideo.src = '';
  }
  currentLightboxElement = null;
}

if (lightboxPrev) {
  lightboxPrev.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
  });
}

if (lightboxNext) {
  lightboxNext.addEventListener('click', (e) => {
    e.stopPropagation();
    navigateLightbox(1);
  });
}

if (lightboxClose) {
  lightboxClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeLightbox();
  });
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (lightbox && lightbox.classList.contains('active')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  }
});

// ===== SCROLL REVEAL ANIMATIONS =====
function revealOnScroll() {
  const reveals = document.querySelectorAll('.reveal');
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    const revealPoint = windowHeight - 80;

    if (top < revealPoint) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('load', revealOnScroll);

// ===== PARALLAX HERO =====
function heroParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  const scrollY = window.scrollY;
  const heroHeight = hero.offsetHeight;
  
  if (scrollY < heroHeight) {
    const content = hero.querySelector('.hero-content');
    if (content) {
      content.style.transform = `translateY(${scrollY * 0.15}px)`;
      content.style.opacity = 1 - (scrollY / heroHeight) * 0.6;
    }
  }
}

window.addEventListener('scroll', heroParallax, { passive: true });

// ===== STAT COUNTER ANIMATION =====
function animateStats() {
  const stats = document.querySelectorAll('.stat-number');
  
  stats.forEach(stat => {
    if (stat.dataset.animated) return;
    
    const rect = stat.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      stat.dataset.animated = 'true';
      
      const text = stat.textContent;
      const num = parseInt(text);
      const suffix = text.replace(/[0-9]/g, '');
      const duration = 1500;
      const start = performance.now();
      
      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(num * eased);
        
        stat.textContent = current + suffix;
        
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      
      requestAnimationFrame(tick);
    }
  });
}

window.addEventListener('scroll', animateStats, { passive: true });
window.addEventListener('load', animateStats);

// ===== INITIAL CALLS =====
handleNavScroll();
handleBackToTop();

// ===== DYNAMIC BRANDS LOADING =====
function loadBrands() {
  try {
    const projects = typeof projectsData !== 'undefined' ? projectsData : [];
    const container = document.getElementById('brands-container');
    if (!container) return;
    
    let html = '';
    
    projects.forEach((brand, index) => {
      const delay = (index % 3 + 1);
      
      let mediaHtml = '';
      let validMediaCount = 0;
      
      brand.media.forEach(item => {
        if (item.type === 'video') {
          mediaHtml += `<div class="brand-image"><video src="${item.path}" autoplay loop muted playsinline></video></div>`;
          validMediaCount++;
        } else if (item.type === 'image') {
          mediaHtml += `<div class="brand-image"><img src="${item.path}" alt="${item.name}" loading="lazy" /></div>`;
          validMediaCount++;
        }
      });
      
      if (validMediaCount === 0) return;
      
      html += `
        <div class="brand-block reveal reveal-delay-${delay}">
          <div class="brand-header">
            <h3>${brand.title}</h3>
            <span class="brand-count">${validMediaCount} Items</span>
          </div>
          <div class="brand-carousel-wrapper">
            <button class="carousel-btn prev-btn" aria-label="Previous">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>
            <div class="brand-grid">
              ${mediaHtml}
            </div>
            <button class="carousel-btn next-btn" aria-label="Next">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      `;
    });
    
    container.innerHTML = html;
    
    // Attach lightbox events to dynamic media
    document.querySelectorAll('#brands-container .brand-image').forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const video = item.querySelector('video');
        if (img) openLightbox(img.src, false, item);
        if (video) openLightbox(video.src, true, item);
      });
    });
    
    // Attach carousel navigation events
    document.querySelectorAll('.brand-carousel-wrapper').forEach(wrapper => {
      const grid = wrapper.querySelector('.brand-grid');
      const prevBtn = wrapper.querySelector('.prev-btn');
      const nextBtn = wrapper.querySelector('.next-btn');
      
      if (prevBtn && nextBtn && grid) {
        prevBtn.addEventListener('click', () => {
          const firstItem = grid.querySelector('.brand-image');
          if (!firstItem) return;
          const itemWidth = firstItem.offsetWidth + 20;
          grid.scrollBy({ left: -itemWidth, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
          const firstItem = grid.querySelector('.brand-image');
          if (!firstItem) return;
          const itemWidth = firstItem.offsetWidth + 20;
          grid.scrollBy({ left: itemWidth, behavior: 'smooth' });
        });
      }
    });
    
    // Trigger scroll reveal for newly added elements
    revealOnScroll();
    
  } catch (error) {
    console.error('Error loading brands:', error);
  }
}

// Load brands if container exists on this page
loadBrands();
