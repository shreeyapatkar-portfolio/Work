// ===== SCROLL REVEAL =====
function revealOnScroll() {
  var reveals = document.querySelectorAll('.reveal');
  var windowHeight = window.innerHeight;
  reveals.forEach(function(el) {
    var top = el.getBoundingClientRect().top;
    if (top < windowHeight - 80) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('load', revealOnScroll);
revealOnScroll();

// ===== HERO PARALLAX =====
window.addEventListener('scroll', function() {
  var hero = document.querySelector('.hero');
  if (!hero) return;
  var scrollY = window.scrollY;
  var heroHeight = hero.offsetHeight;
  if (scrollY < heroHeight) {
    var content = hero.querySelector('.hero-content');
    if (content) {
      content.style.transform = 'translateY(' + (scrollY * 0.15) + 'px)';
      content.style.opacity = 1 - (scrollY / heroHeight) * 0.6;
    }
  }
}, { passive: true });

// ===== NAVBAR SCROLL =====
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ===== HAMBURGER MENU =====
var hamburger = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', function() {
  var isOpen = mobileMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  document.body.style.overflow = isOpen ? 'hidden' : '';
});
mobileMenu.querySelectorAll('a').forEach(function(link) {
  link.addEventListener('click', function() {
    mobileMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
  });
});

// ===== BACK TO TOP =====
var backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', function() {
  backToTop.classList.toggle('visible', window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener('click', function() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
