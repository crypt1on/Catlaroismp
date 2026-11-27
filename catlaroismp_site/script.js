const copyBtn = document.getElementById('copyIp');
const ip = document.getElementById('serverIp').textContent.trim();
const toast = document.getElementById('toast');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(ip);
    toast.textContent = 'Server IP copied!';
  } catch (e) {
    toast.textContent = ip;
  }
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2200);
});
const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
toggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const links = document.querySelectorAll('.nav-link');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
window.addEventListener('scroll', () => {
  let current = 'home';
  sections.forEach(section => { if (window.scrollY >= section.offsetTop - 160) current = section.id; });
  links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + current));
});
