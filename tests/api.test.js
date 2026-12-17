import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

const server = app.listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

test('health check responde com estado ok', async () => {
  const response = await fetch(`${base}/api/health`);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).status, 'ok');
});

test('unidades confirmadas são públicas', async () => {
  const response = await fetch(`${base}/api/units`);
  const body = await response.json();
  assert.equal(body.data.length, 3);
  assert.equal(body.data.find((unit) => unit.slug === 'y5').phone, '+244 941 164 066');
});

test('agenda e serviços públicos estão disponíveis', async () => {
  const agenda = await (await fetch(`${base}/api/agenda`)).json();
  const services = await (await fetch(`${base}/api/services`)).json();
  assert.equal(agenda.data.unitHours, '24 horas');
  assert.equal(services.data.length, 3);
});

test('contacto valida os dados e fica preparado para entrega futura', async () => {
  const response = await fetch(`${base}/api/contact`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Teste', email: 'teste@example.com', message: 'Mensagem de teste' }) });
  const body = await response.json();
  assert.equal(response.status, 202);
  assert.equal(body.recipient, 'farmaciazelafarmacia@gmail.com');
});

test.after(() => server.close());
