/**
 * TONERWEB – KONTORPRODUKTER
 * script.js
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Active nav highlight ── */
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

  /* ── Search bar: prevent empty submit ── */
  const searchBtn = document.querySelector('.search-btn');
  const searchInput = document.querySelector('.search-bar input');
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => {
      const query = searchInput.value.trim();
      if (query) {
        // In a real app, redirect to search results page
        console.log('Searching for:', query);
      } else {
        searchInput.focus();
      }
    });

    searchInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') searchBtn.click();
    });
  }

  /* ── Category header toggle (collapsible on mobile) ── */
  const catHeaders = document.querySelectorAll('.cat-header');
  catHeaders.forEach(header => {
    header.addEventListener('click', () => {
      if (window.innerWidth <= 600) {
        const list = header.nextElementSibling;
        if (list && list.classList.contains('cat-list')) {
          const isHidden = list.style.display === 'none';
          list.style.display = isHidden ? 'block' : 'none';
        }
      }
    });
  });

  /* ── Highlight category links on hover ── */
  const catLinks = document.querySelectorAll('.cat-list li a');
  catLinks.forEach(link => {
    link.addEventListener('mouseenter', function () {
      this.style.paddingLeft = '6px';
      this.style.transition = 'padding-left 0.15s';
    });
    link.addEventListener('mouseleave', function () {
      this.style.paddingLeft = '0';
    });
  });

});
