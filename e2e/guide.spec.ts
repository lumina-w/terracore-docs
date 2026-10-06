import { expect, test } from '@playwright/test';

test('home presents both plans and starts the guide from Semilla', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('TerraCore');
  await expect(
    page
      .getByRole('region', { name: 'Guías por plan' })
      .getByText('Plan Profesional', { exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'Abrir TerraCore' }).first()).toHaveAttribute(
    'target',
    '_blank',
  );
  await page.locator('.sidebar').getByRole('button', { name: 'Empezar', exact: true }).click();
  await page.locator('.sidebar').getByRole('link', { name: 'Qué es TerraCore' }).click();
  await expect(page).toHaveURL(/\/empezar\/que-es-terracore\/$/);
});

test('Profesional shows its root page with the guide navigation', async ({ page }) => {
  await page.goto('/profesional/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('TerraCore');
  await expect(page.locator('main').getByText('Acceso limitado', { exact: true })).toBeVisible();
  await expect(page.locator('.sidebar').getByText('Empezar', { exact: true })).toBeVisible();
  await expect(page.locator('.sidebar').getByText('Tu equipo', { exact: true })).toBeVisible();

  const switcher = page.locator('.sidebar [data-plan-switcher]');
  await switcher.locator('summary').click();
  await expect(switcher).toHaveAttribute('data-open', '');
  await expect(switcher.getByRole('link', { name: 'Plan Semilla Guía completa' })).toBeVisible();
});

test('a guide page shows its title, table of contents and pager', async ({ page }) => {
  await page.goto('/finca/animales/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Animales');
  await expect(
    page.getByRole('navigation', { name: 'Páginas anterior y siguiente' }),
  ).toBeVisible();
  await expect(
    page
      .getByRole('navigation', { name: 'Páginas anterior y siguiente' })
      .getByRole('link', { name: /Siguiente/ }),
  ).toHaveAttribute('href', '/finca/cultivos/');
});

test('search finds a page by its content', async ({ page }) => {
  await page.goto('/');
  const input = page.locator('.topbar [data-search-input]');
  await input.fill('vacuna');
  await expect(
    page.locator('.topbar .res-row').filter({ hasText: 'Salud Animal' }).first(),
  ).toBeVisible();
});

test('sidebar collapses and expands', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Ocultar menú' }).click();
  await expect(page.locator('.shell')).toHaveAttribute('data-collapsed', '');
  await page.getByRole('button', { name: 'Mostrar menú' }).click();
  await expect(page.locator('.shell')).not.toHaveAttribute('data-collapsed', '');
});

test('unknown routes show the 404 page', async ({ page }) => {
  const res = await page.goto('/no-existe/');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('No encontramos esta página')).toBeVisible();
});
