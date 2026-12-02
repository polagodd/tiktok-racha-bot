// Muestra los nombres de tus chats para que elijas cuáles poner en chats.json.
// Uso: TIKTOK_SESSIONID=... node list-chats.js
const { openTikTok, getChatItems } = require('./lib');

(async () => {
  const { browser, page } = await openTikTok({ headless: process.env.HEADLESS !== 'false' });
  const items = await getChatItems(page);
  console.log('\nTus chats (copia los nombres exactos a chats.json):\n');
  items.forEach((it) => console.log(`  ${it.index + 1}. ${it.name}`));
  await browser.close();
})().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
