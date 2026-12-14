const request = async (path) => { const response = await fetch(path); if (!response.ok) throw new Error('Não foi possível carregar a informação.'); return response.json(); };
export const getUnits = () => request('/api/units');
export const getProducts = (search = '') => request(`/api/products?limit=12${search ? `&search=${encodeURIComponent(search)}` : ''}`);
export const getPosts = () => request('/api/posts?limit=6');
