export const confirmedUnits = [
  { id: 'unit-y5', slug: 'y5', name: 'Unidade Y5', phone: '+244 941 164 066', address: 'Quarteirão Y, Prédio Y5', isOpen24h: true, mapsUrl: 'https://maps.app.goo.gl/GnrSS58JumdzcvKq5', mapsLabel: 'Ver no Google Maps', isDemo: false },
  { id: 'unit-d3', slug: 'd3', name: 'Unidade D3', phone: '+244 957 297 392', address: 'Quarteirão D, Prédio D3', plusCode: '2734+G8 Kilamba, Angola', isOpen24h: true, mapsUrl: 'https://maps.app.goo.gl/KoPfK7CchErC8VYR6', mapsLabel: 'Ver fotos e direcções', isDemo: false },
  { id: 'unit-t19', slug: 't19', name: 'Unidade T19', phone: '+244 945 355 346', address: 'Quarteirão T, Prédio T19', plusCode: '2726+M2 Kilamba, Angola', isOpen24h: true, mapsUrl: 'https://maps.app.goo.gl/4jdWCgxPxdzUW7cQ8', mapsLabel: 'Ver fotos e direcções', isDemo: false }
];

export const publicAgenda = {
  title: 'Horários de atendimento',
  unitHours: '24 horas',
  note: 'Serviços específicos devem ser confirmados junto da unidade.'
};

export const publicServices = [
  { slug: 'entrega', name: 'Entrega', status: 'Disponibilidade a confirmar por unidade' },
  { slug: 'consultoria-farmaceutica', name: 'Consultoria farmacêutica', status: 'Informação e condições a confirmar' },
  { slug: 'informacao-produtos', name: 'Informação sobre produtos', status: 'Catálogo informativo, sem compra online' }
];

export const demoCategories = [
  { id: 'cat-cuidado', slug: 'cuidados-diarios', name: 'Cuidados diários', isDemo: true },
  { id: 'cat-bem-estar', slug: 'bem-estar', name: 'Bem-estar', isDemo: true }
];

export const demoProducts = [
  { id: 'demo-product-1', slug: 'catalogo-em-preparacao', name: 'Catálogo em preparação', description: 'A Farmácia Zela está a preparar a apresentação pública do seu catálogo.', categorySlug: 'cuidados-diarios', isDemo: true, status: 'published' }
];

export const demoPosts = [
  { id: 'demo-post-1', slug: 'informacao-em-preparacao', title: 'Informação em preparação', excerpt: 'Em breve encontrará aqui publicações informativas da Farmácia Zela.', content: 'Esta área será actualizada com publicações informativas aprovadas pela Farmácia Zela.', categorySlug: 'bem-estar', publishedAt: '2026-01-01', isDemo: true, status: 'published' }
];
