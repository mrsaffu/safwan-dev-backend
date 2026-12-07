import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { once } from 'node:events';
import app from '../src/app.js';
import { getPortfolioOverview } from '../src/services/portfolio.service.js';
import projectsService from '../src/services/projects.service.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (!server) return;
  server.closeAllConnections();
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('health endpoint returns an operational status envelope', async () => {
  const response = await fetch(`${baseUrl}/health`);
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.success, true);
  assert.equal(typeof payload.data.uptimeSeconds, 'number');
  assert.ok(
    ['disconnected', 'connected', 'connecting', 'disconnecting'].includes(
      payload.data.database
    )
  );
});

test('root endpoint identifies the API and its health route', async () => {
  const response = await fetch(`${baseUrl}/`);
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.success, true);
  assert.equal(payload.data.name, 'Safwan Ahmad Portfolio API');
  assert.equal(payload.data.health, '/health');
  assert.equal(payload.data.api, '/api/v1');
});

test('API root identifies the current API version', async () => {
  const response = await fetch(`${baseUrl}/api/v1`);
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.success, true);
  assert.equal(payload.data.version, 'v1');
});

test('portfolio endpoint returns its static overview', async () => {
  const response = await fetch(`${baseUrl}/api/v1/portfolio`);
  const payload = await response.json();

  assert.equal(response.status, 200);
  assert.equal(payload.success, true);
  assert.ok(payload.data);
});

test('homepage project cards match the first three featured Projects API records', () => {
  const homepageProjects = getPortfolioOverview().projects;
  const canonicalProjects = projectsService
    .getProjects()
    .projects.filter((project) => project.featured)
    .slice(0, 3);

  assert.equal(homepageProjects.length, 3);
  assert.deepEqual(
    homepageProjects.map(({ slug, title, category, shortDescription, technologies }) => ({
      slug,
      title,
      category,
      shortDescription,
      technologies,
    })),
    canonicalProjects.map(({ slug, title, category, shortDescription, technologies }) => ({
      slug,
      title,
      category,
      shortDescription,
      technologies,
    }))
  );
});

test('contact endpoint rejects invalid input without attempting email delivery', async () => {
  const response = await fetch(`${baseUrl}/api/v1/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({}),
  });
  const payload = await response.json();

  assert.equal(response.status, 422);
  assert.equal(payload.success, false);
  assert.ok(payload.errors.length > 0);
});
