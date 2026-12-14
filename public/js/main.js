import { getUnits, getProducts, getPosts } from './api.js';

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#039;' }[char]));
const message = (element, text) => { element.innerHTML = `<p class="loading">${esc(text)}</p>`; };

const renderUnits = ({ data }) => { document.querySelector('#units-grid').innerHTML = data.map((unit) => `<article class="unit-card"><span class="open-badge">Aberta 24 horas</span><h3>${esc(unit.name)}</h3><a class="phone" href="tel:${esc(unit.phone.replaceAll(' ', ''))}">${esc(unit.phone)}</a><address>${esc(unit.address)}</address><a class="button button-primary" href="tel:${esc(unit.phone.replaceAll(' ', ''))}">Contactar <span aria-hidden="true">→</span></a></article>`).join(''); };
const renderProducts = ({ data }) => { document.querySelector('#products-grid').innerHTML = data.length ? data.map((item) => `<article class="content-card"><span class="tag">${esc(item.categorySlug || 'Catálogo')}</span><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p></article>`).join('') : '<p class="loading">Não encontrámos resultados para essa pesquisa.</p>'; };
const renderPosts = ({ data }) => { document.querySelector('#posts-grid').innerHTML = data.map((item) => `<article class="content-card"><span class="tag">${esc(item.categorySlug || 'Publicação')}</span><h3>${esc(item.title)}</h3><p>${esc(item.excerpt)}</p><a class="button button-primary" href="#publicacoes">Ler publicação <span aria-hidden="true">→</span></a></article>`).join(''); };

const load = async () => { try { renderUnits(await getUnits()); renderProducts(await getProducts()); renderPosts(await getPosts()); } catch { ['#units-grid','#products-grid','#posts-grid'].forEach((selector) => message(document.querySelector(selector), 'A informação estará disponível em breve.')); } };
document.querySelector('#product-search').addEventListener('submit', async (event) => { event.preventDefault(); const input = new FormData(event.currentTarget).get('search'); try { renderProducts(await getProducts(input)); } catch { message(document.querySelector('#products-grid'), 'Não foi possível pesquisar neste momento.'); } });
load();
