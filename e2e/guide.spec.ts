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
  await page.getByRole('link', { name: 'Empezar', exact: true }).first().click();
  await expect(page).toHaveURL(/\/empezar\/que-es-terracore\/$/);
});

test('Profesional only exposes its root page', async ({ page }) => {
  await page.goto('/profesional/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('TerraCore');
  await expect(page.getByText('Acceso limitado', { exact: true }).first()).toBeVisible();
  await expect(page.getByText('Empezar', { exact: true })).not.toBeVisible();
  await expect(page.getByText('Tu equipo', { exact: true })).not.toBeVisible();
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
