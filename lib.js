// Utilidades compartidas: abrir TikTok con tu cookie de sesión.
const { chromium } = require('playwright');

const MESSAGES_URL = 'https://www.tiktok.com/messages?lang=es';

function getSessionId() {
  const sid = (process.env.TIKTOK_SESSIONID || '').trim();
  if (!sid) {
    console.error('Falta la variable de entorno TIKTOK_SESSIONID (tu cookie "sessionid" de TikTok).');
    process.exit(1);
  }
  return sid;
}

// Centro de datos de TikTok donde vive la cuenta. Desde servidores de EE. UU.
// hay que indicarlo o TikTok dice "session expired". Se prueban en orden.
const IDCS = (process.env.TIKTOK_IDC || 'useast1a,alisg,maliva,useast2a')
  .split(',').map((s) => s.trim()).filter(Boolean);

async function openTikTok({ headless = true } = {}) {
  const sid = getSessionId();
  const browser = await chromium.launch({ headless });

  let context;
  let page;
  for (const idc of IDCS) {
    context = await browser.newContext({
      locale: 'es-ES',
      viewport: { width: 1366, height: 900 },
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
    });

    // TikTok usa varias cookies con el mismo valor de sesión.
    const cookies = ['sessionid', 'sessionid_ss', 'sid_tt'].map((name) => ({ name, value: sid, httpOnly: true }));
    cookies.push({ name: 'tt-target-idc', value: idc, httpOnly: false });
    await context.addCookies(cookies.map((c) => ({
      ...c, domain: '.tiktok.com', path: '/', secure: true, sameSite: 'None',
    })));

    page = await context.newPage();
    await page.goto(MESSAGES_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(5000);
    if (!/\/login/.test(page.url())) {
      console.log(`Sesión aceptada (centro de datos ${idc}).`);
      break;
    }
    console.log(`Centro de datos ${idc}: sesión rechazada, pruebo el siguiente...`);
    await page.screenshot({ path: 'error-login.png' });
    await context.close();
    page = null;
  }

  // Si en todos nos manda al login, la sesión no es válida.
  if (!page) {
    await browser.close();
    throw new Error('TikTok redirigió al login: el sessionid es inválido o caducó.');
  }

  // Espera a que cargue la lista de chats.
  await page
    .locator('[data-e2e="dm-new-conversation-item"]')
    .first()
    .waitFor({ timeout: 45000 })
    .catch(async () => {
      await page.screenshot({ path: 'error-lista.png' });
      throw new Error('No se cargó la lista de chats (mira error-lista.png).');
    });

  return { browser, context, page };
}

async function getChatItems(page) {
  const items = page.locator('[data-e2e="dm-new-conversation-item"]');
  const count = await items.count();
  const result = [];
  for (let i = 0; i < count; i++) {
    const item = items.nth(i);
    const text = (await item.innerText()).trim();
    const nick = item.locator('[data-e2e="dm-new-conversation-nickname"]');
    const name = (await nick.count())
      ? (await nick.first().innerText()).trim()
      : text.split('\n')[0].trim(); // primera línea = nombre del chat
    result.push({ index: i, name, text });
  }
  return result;
}

module.exports = { openTikTok, getChatItems };
