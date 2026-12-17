import { getUnits, getProducts, getPosts } from './api.js';

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[char]));
const message = (element, text) => { element.innerHTML = `<p class="loading">${esc(text)}</p>`; };

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
const setMenu = (open) => {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  primaryNav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
};
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
primaryNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setMenu(false); });

const backToTop = document.querySelector('.back-to-top');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500), { passive: true });
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const renderUnits = ({ data }) => { document.querySelector('#units-grid').innerHTML = data.map((unit) => `<article class="unit-card"><span class="open-badge">Aberta 24 horas</span><h3>${esc(unit.name)}</h3><a class="phone" href="tel:${esc(unit.phone.replaceAll(' ', ''))}">${esc(unit.phone)}</a><address>${esc(unit.address)}${unit.plusCode ? `<br><small>${esc(unit.plusCode)}</small>` : ''}</address><div class="unit-actions"><a class="button button-primary" href="tel:${esc(unit.phone.replaceAll(' ', ''))}">Contactar <span aria-hidden="true">→</span></a><a class="map-link" href="${esc(unit.mapsUrl)}" target="_blank" rel="noopener noreferrer">${esc(unit.mapsLabel)} <span aria-hidden="true">↗</span></a></div></article>`).join(''); };
const renderProducts = ({ data }) => { document.querySelector('#products-grid').innerHTML = data.length ? data.map((item) => `<article class="content-card"><span class="tag">${esc(item.categorySlug || 'Catálogo')}</span><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p></article>`).join('') : '<p class="loading">Não encontrámos resultados para essa pesquisa.</p>'; };
const renderPosts = ({ data }) => { document.querySelector('#posts-grid').innerHTML = data.map((item) => `<article class="content-card"><span class="tag">${esc(item.categorySlug || 'Publicação')}</span><h3>${esc(item.title)}</h3><p>${esc(item.excerpt)}</p><a class="button button-primary" href="#publicacoes">Ler publicação <span aria-hidden="true">→</span></a></article>`).join(''); };

const load = async () => { try { renderUnits(await getUnits()); renderProducts(await getProducts()); renderPosts(await getPosts()); } catch { ['#units-grid','#products-grid','#posts-grid'].forEach((selector) => message(document.querySelector(selector), 'A informação estará disponível em breve.')); } };
document.querySelector('#product-search').addEventListener('submit', async (event) => { event.preventDefault(); const input = new FormData(event.currentTarget).get('search'); try { renderProducts(await getProducts(input)); } catch { message(document.querySelector('#products-grid'), 'Não foi possível pesquisar neste momento.'); } });
document.querySelector('#contact-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const feedback = document.querySelector('#contact-feedback');
  const data = Object.fromEntries(new FormData(form).entries());
  feedback.textContent = 'A validar a mensagem…';
  try {
    const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error?.message || 'Não foi possível validar a mensagem.');
    const subject = encodeURIComponent(`Contacto — ${data.name}`);
    const body = encodeURIComponent(`${data.message}\n\nContacto: ${data.name}\nEmail: ${data.email}`);
    feedback.textContent = 'Mensagem preparada. A abrir o seu programa de email…';
    window.location.href = `mailto:farmaciazelafarmacia@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
  } catch (error) { feedback.textContent = error.message; }
});
load();
