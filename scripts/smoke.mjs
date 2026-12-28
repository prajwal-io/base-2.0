import assert from "node:assert/strict";

const base = process.env.SMOKE_URL || "http://127.0.0.1:3100";
for (let attempt = 0; ; attempt++) {
  try {
    const response = await fetch(base);
    assert.equal(response.status, 200);
    break;
  } catch (error) {
    if (attempt === 29) throw error;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
}

for (const path of ["/", "/about", "/community", "/connect", "/contact", "/editions", "/editions/01", "/events", "/founder", "/highlights", "/join", "/reviews", "/videos"]) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  assert.match(html, /<main[\s>]/, path);
  assert.match(html, /<title>/, path);
}
for (const path of ["/hero-preview", "/hero-preview/sketch", "/missing-page"]) {
  assert.equal((await fetch(base + path)).status, 404, path);
}
assert.equal((await fetch(base + "/images/backtobase-logo-small.webp")).status, 200);
console.log("Production smoke checks passed.");
