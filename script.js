document.addEventListener('DOMContentLoaded', () => {

  // 1. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // 2. Navbar scroll effect
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // 3. Hamburger menu toggle
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  // 4. Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // 5. Intersection Observer — staggered fade-in
  const fadeEls = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger siblings in the same parent
        const siblings = entry.target.parentElement.querySelectorAll('.fade-in:not(.visible)');
        siblings.forEach((sibling, i) => {
          setTimeout(() => sibling.classList.add('visible'), i * 90);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => observer.observe(el));

  // 6. Active nav link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => {
          a.style.color = '';
          if (a.getAttribute('href') === '#' + entry.target.id) {
            a.style.color = 'var(--text)';
          }
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // 7. Console greeting
  console.log(
    '%c ⚡ Sarvesh Gupta | Full Stack Developer ',
    'background: #7c3aed; color: #fff; font-size: 14px; padding: 8px 18px; border-radius: 8px; font-family: monospace;'
  );
  console.log('%c Built with Vanilla HTML/CSS/JS', 'color: #22d3ee; font-family: monospace; font-size: 12px;');

});












// Fetch LeetCode Stats
fetch('https://alfa-leetcode-api.onrender.com/sarveshgupta1808/solved')
  .then(r => r.json())
  .then(data => {
    const easy   = data.easySolved   || 0;
    const medium = data.mediumSolved || 0;
    const hard   = data.hardSolved   || 0;
    const total  = data.solvedProblem || (easy + medium + hard);

    const totalEasy   = data.totalEasy   || 874;
    const totalMedium = data.totalMedium || 1838;
    const totalHard   = data.totalHard   || 826;

    document.getElementById('lc-total').textContent  = total;
    document.getElementById('lc-easy').textContent   = easy;
    document.getElementById('lc-medium').textContent = medium;
    document.getElementById('lc-hard').textContent   = hard;

    // Progress bars (% of total in each tier)
    setTimeout(() => {
      document.getElementById('lc-easy-bar').style.width   = Math.round(easy / totalEasy * 100)   + '%';
      document.getElementById('lc-med-bar').style.width    = Math.round(medium / totalMedium * 100) + '%';
      document.getElementById('lc-hard-bar').style.width   = Math.round(hard / totalHard * 100)   + '%';
      document.getElementById('lc-easy-pct').textContent   = easy + '/' + totalEasy;
      document.getElementById('lc-med-pct').textContent    = medium + '/' + totalMedium;
      document.getElementById('lc-hard-pct').textContent   = hard + '/' + totalHard;
    }, 300);
  })
  .catch(() => {
    // If API is down, show fallback
    document.getElementById('lc-total').textContent = 'N/A';
  });

// Fetch LeetCode Rank separately
fetch('https://alfa-leetcode-api.onrender.com/sarveshgupta1808')
  .then(r => r.json())
  .then(data => {
    if (data.ranking) {
      document.getElementById('lc-rank').textContent = '#' + Number(data.ranking).toLocaleString();
    }
  })
  .catch(() => {});