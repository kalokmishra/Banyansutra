import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = process.cwd();
const distHtmlPath = path.resolve(rootDir, 'dist/index.html');
const ssrDir = path.resolve(rootDir, 'dist-ssr');
const ssrEntryPath = path.resolve(ssrDir, 'entry-server.js');

async function prerender() {
  if (!fs.existsSync(distHtmlPath)) {
    throw new Error(`Missing built client HTML at ${distHtmlPath}`);
  }
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing built SSR entry at ${ssrEntryPath}`);
  }

  const template = fs.readFileSync(distHtmlPath, 'utf-8');
  const { render } = await import(pathToFileURL(ssrEntryPath).href);
  const appHtml = render();

  if (!template.includes('<!--app-html-->')) {
    throw new Error('Prerender marker <!--app-html--> not found in dist/index.html');
  }

  const finalHtml = template.replace('<!--app-html-->', appHtml);
  fs.writeFileSync(distHtmlPath, finalHtml, 'utf-8');

  // Remove temporary SSR bundle directory so dist-ssr is not left behind
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Prerendered dist/index.html (${Buffer.byteLength(finalHtml, 'utf-8')} bytes)`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
