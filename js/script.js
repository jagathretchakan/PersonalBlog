// Small behaviors: year, mobile menu, copy email
document.addEventListener('DOMContentLoaded', () => {
  // year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile menu toggle
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = expanded ? 'none' : 'flex';
    });
  }

  // copy email button
  const copyBtn = document.getElementById('copy-email');
  const emailLink = document.getElementById('email-link');
  if (copyBtn && emailLink) {
    copyBtn.addEventListener('click', async () => {
      const email = emailLink.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied ✓';
        setTimeout(() => (copyBtn.textContent = 'Copy email'), 1800);
      } catch (e) {
        // fallback: select and prompt
        window.prompt('Copy your email:', email);
      }
    });
  }

  // progressive enhancement: sample dynamic projects (optional)
  const projects = [
    {title: 'Project One', desc: 'Short description', url:'#'},
  ];
  const list = document.getElementById('projects-list');
  if (list && projects.length) {
    list.innerHTML = projects.map(p =>
      `<li><strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.desc)} ${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">View</a>` : ''}</li>`
    ).join('');
  }
});

// simple HTML escaper
function escapeHtml(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
