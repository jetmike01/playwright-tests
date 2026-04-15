import { test, expect } from '@playwright/test';
import fs from 'fs';
import 'dotenv/config';

test('login y acceso a datos personales', async ({ page }, testInfo) => {

  await page.context().clearCookies();
  await page.goto('https://portalpagos.uba.ar/');

  await page.getByRole('link', { name: 'Iniciar sesión' }).click();
  await page.getByRole('combobox').selectOption('4');

  // 🔐 VARIABLES DE ENTORNO
  await page.getByRole('textbox', { name: /Número/ })
    .fill(process.env.USER_DNI);

  await page.getByRole('textbox', { name: 'Email' })
    .fill(process.env.USER_EMAIL);

  await page.getByRole('textbox', { name: 'Contraseña' })
    .fill(process.env.USER_PASSWORD);

  await page.getByRole('button', { name: 'Ingresar' }).click();

  console.log('✅ Login ejecutado correctamente');

  // ✅ VALIDACIÓN 1
  await expect(
    page.getByRole('link', { name: 'Datos personales' })
  ).toBeVisible();

  // ✅ VALIDACIÓN 2
  await expect(
    page.getByRole('button', { name: /Michael/i })
  ).toBeVisible();

  console.log('👤 Usuario validado correctamente');

  // Navegación
  await page.getByRole('link', { name: 'Datos personales' }).click();

  console.log('📄 Acceso a datos personales exitoso');

  // ✅ VALIDACIÓN 3
  await expect(page).toHaveURL('https://portalpagos.uba.ar/datos');

  // ✅ VALIDACIÓN 4
  await expect(
    page.getByRole('textbox', { name: 'Email:' })
  ).toHaveValue(process.env.USER_EMAIL);

  console.log('📧 Email validado correctamente');

  // 📁 Carpeta por test
  const testName = testInfo.title.replace(/\s+/g, '-').toLowerCase();
  const dirPath = `screenshots/${testName}`;

  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  // 📸 Timestamp limpio
  const now = new Date();
  const timestamp = now
    .toLocaleString('sv-SE', {
      timeZone: 'America/Argentina/Buenos_Aires'
    })
    .replace(/[: ]/g, '-');

  const filePath = `${dirPath}/captura-${timestamp}.png`;

  await page.screenshot({ path: filePath, fullPage: true });

  console.log(`📸 Captura guardada en: ${filePath}`);
  console.log('🧪 Test finalizado correctamente');
  
});