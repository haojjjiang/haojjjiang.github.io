const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
let preference;
try { preference = localStorage.getItem('hao-theme'); } catch {}
const initialTheme = preference || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#141c26' : '#ffffff';
}
setTheme(initialTheme);
themeButton.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(theme);
  try { localStorage.setItem('hao-theme', theme); } catch {}
});
const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { navigation.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = navigation.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
document.querySelector('a[href="#ongoing-work"]').addEventListener('click', () => { document.querySelector('#ongoing-work').open = true; });

const citations = {
  bsann: `@article{jiang2026bsann,\n  author = {Jiang, Hao and Choueiri, Edgar},\n  title = {Stereo Audio Rendering for Personal Sound Zones Using a Binaural Spatially Adaptive Neural Network ({BSANN})},\n  journal = {IEEE Transactions on Audio, Speech and Language Processing},\n  year = {2026},\n  volume = {34},\n  pages = {4403--4418},\n  doi = {10.1109/TASLPRO.2026.3739172}\n}`,
  aes: `@inproceedings{jiang2026physically,\n  author = {Jiang, Hao and Choueiri, Edgar},\n  title = {Physically Informed Acoustic Modeling for Neural Personal Sound Zone Rendering},\n  booktitle = {161st Convention of the Audio Engineering Society},\n  year = {2026},\n  address = {Nashville, TN, USA},\n  note = {Express Paper}\n}`,
  anc: `@article{jiang2024earpositioning,\n  author = {Jiang, Hao and Chen, Hongyu and Tao, Jiancheng and Zou, Haishan and Qiu, Xiaojun},\n  title = {Accuracy requirements of ear-positioning for active control of road noise in a car},\n  journal = {Applied Acoustics},\n  year = {2024},\n  volume = {225},\n  pages = {110164},\n  doi = {10.1016/j.apacoust.2024.110164}\n}`,
  headrest: `@article{jiang2024headrest,\n  author = {Jiang, Hao and Li, Hang and Tao, Jiancheng},\n  title = {Accuracy requirements for ear-positioning in active noise control headrests for automobile road noise with different secondary source configurations},\n  journal = {Acta Acustica},\n  year = {2024},\n  volume = {49},\n  number = {6},\n  pages = {1255--1263},\n  doi = {10.12395/0371-0025.2024158},\n  note = {In Chinese}\n}`
};
const dialog = document.querySelector('#citation-dialog');
const citationContent = document.querySelector('#citation-content');
const status = document.querySelector('#copy-status');
let downloadUrl;
document.querySelectorAll('[data-citation]').forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.citation;
  citationContent.textContent = citations[key];
  status.textContent = '';
  if(downloadUrl) URL.revokeObjectURL(downloadUrl);
  downloadUrl = URL.createObjectURL(new Blob([citations[key] + '\n'], {type: 'application/x-bibtex'}));
  const download = document.querySelector('#download-citation');
  download.href = downloadUrl; download.download = `jiang-${key}.bib`;
  dialog.showModal();
}));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if(e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); }});
document.querySelector('#copy-citation').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(citationContent.textContent); status.textContent = 'Citation copied.'; }
  catch { status.textContent = 'Copy is unavailable here. Select the citation text or download the .bib file.'; }
});
if('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) { navigation.querySelectorAll('a').forEach(a => { const active = a.hash === `#${entry.target.id}`; a.classList.toggle('active', active); if(active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }); }});
  }, {rootMargin: '-15% 0px -60% 0px', threshold: 0});
  document.querySelectorAll('#about,#research,#publications,#experience,#contact').forEach(section => observer.observe(section));
}
