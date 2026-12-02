// Envía un mensaje a cada chat seleccionado para mantener la racha.
// Uso: TIKTOK_SESSIONID=... CHATS="Ana,Juan" MESSAGE="🔥" node streak.js
const fs = require('fs');
const path = require('path');
const { openTikTok, getChatItems } = require('./lib');

function loadConfig() {
  let chats = [];
  let message = '🔥';

  const file = path.join(__dirname, 'chats.json');
  if (fs.existsSync(file)) {
    const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
    chats = cfg.chats || [];
    message = cfg.message || message;
  }
  // Las variables de entorno tienen prioridad (útil para GitHub Secrets).
  if (process.env.CHATS) chats = process.env.CHATS.split(',').map((s) => s.trim()).filter(Boolean);
  if (process.env.MESSAGE) message = process.env.MESSAGE;

  if (!chats.length) {
    console.error('No hay chats seleccionados. Rellena chats.json o la variable CHATS.');
    process.exit(1);
  }
  return { chats, message };
}

const norm = (s) => s.normalize('NFKC').toLowerCase().trim();

async function sendToChat(page, chatName, message) {
  const items = await getChatItems(page);
  const target =
    items.find((it) => norm(it.name) === norm(chatName)) ||
    items.find((it) => norm(it.text).includes(norm(chatName)));
  if (!target) throw new Error(`No encontré el chat "${chatName}" en la lista.`);

  await page.locator('[data-e2e="dm-new-conversation-item"]').nth(target.index).click();
  await page.waitForTimeout(2500);

  // Caja de texto del mensaje (editor contenteditable).
  const input = page
    .locator('[data-e2e="message-input-area"] [contenteditable="true"], .public-DraftEditor-content[contenteditable="true"]')
    .first();
  await input.waitFor({ timeout: 20000 });
  await input.click();
  await page.keyboard.insertText(message);
  await page.waitForTimeout(800);
  await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);

  // Comprueba que el mensaje aparece como último mensaje del chat.
  const msgs = page.locator('[data-e2e="dm-new-message-text"]');
  const n = await msgs.count();
  const last = n ? (await msgs.nth(n - 1).innerText()).trim() : '';
  if (!last.includes(message.trim())) {
    throw new Error(`No pude confirmar el envío (último mensaje: "${last.slice(0, 40)}").`);
  }
}

(async () => {
  const { chats, message } = loadConfig();
  const { browser, page } = await openTikTok({ headless: process.env.HEADLESS !== 'false' });

  let failed = 0;
  for (const chat of chats) {
    try {
      await sendToChat(page, chat, message);
      console.log(`✅ Enviado a "${chat}"`);
    } catch (err) {
      failed++;
      console.error(`❌ ${chat}: ${err.message}`);
      const safe = chat.replace(/[^\w-]+/g, '_');
      await page.screenshot({ path: `error-${safe}.png` }).catch(() => {});
    }
  }

  await browser.close();
  console.log(`Listo: ${chats.length - failed}/${chats.length} enviados.`);
  process.exit(failed ? 1 : 0);
})().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
