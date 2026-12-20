import fs from 'node:fs';
import path from 'node:path';

const KEY = 'd339748926c8430da2264f0abde23f6b';
const HOST = 'jichangindex.blog';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.join(process.cwd(), 'dist', 'sitemap.xml');

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('Missing dist/sitemap.xml. Run npm run build first.');
    process.exit(1);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (urlList.length === 0) {
    console.error('No URLs found in sitemap.xml.');
    process.exit(1);
  }

  // Verify live key file first
  try {
    const keyRes = await fetch(KEY_LOCATION);
    const keyBody = (await keyRes.text()).trim();
    if (!keyRes.ok || keyBody !== KEY) {
      console.error(
        JSON.stringify({
          step: 'verify_live_key',
          ok: false,
          url: KEY_LOCATION,
          status: keyRes.status,
          hint: 'Wait for Cloudflare Pages deployment to finish so the key file is publicly accessible.',
        })
      );
      process.exit(2);
    }
  } catch (err) {
    console.error(JSON.stringify({ step: 'verify_live_key', ok: false, error: err.message }));
    process.exit(2);
  }

  // Submit to IndexNow API
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(
    JSON.stringify(
      {
        step: 'submit_indexnow',
        status: res.status,
        statusText: res.statusText,
        submittedUrls: urlList.length,
        keyLocation: KEY_LOCATION,
        response: text || '(empty)',
      },
      null,
      2
    )
  );
  if (res.status !== 200 && res.status !== 202) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
