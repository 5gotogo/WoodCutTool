import { copyFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, renameSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import assert from 'node:assert/strict';

const root = resolve(import.meta.dirname, '..');
const read = file => readFileSync(join(root, file), 'utf8');
const config = JSON.parse(read('config/public-files.json'));
const files = new Set(['_routes.json','_headers','_redirects','robots.txt','site.webmanifest','favicon.ico','feed.xml','sitemap.xml',
  ...config.extraPages, ...config.downloads, ...config.assets]);
for (const [, path] of read('sitemap.xml').matchAll(/<loc>https:\/\/woodcuttool\.com\/(sitemap-[a-z-]+\.xml)<\/loc>/g)) files.add(path);
for (const route of Object.keys(JSON.parse(read('data/sitemap-lastmod.json')))) files.add(route.slice(1) + 'index.html');
for (const [dir, pattern] of [
  ['images', /\.(?:webp|avif|svg|png|jpe?g)$/],
  ['fast', /^[\w-]+\.[0-9a-f]{16}\.js$/],
  ['blog-translations', /^[\w-]+\.json$/],
]) {
  for (const path of readdirSync(join(root, 'assets', dir), {recursive:true})) {
    if (pattern.test(path) && !path.split('/').some(part => part.startsWith('.'))) files.add('assets/' + dir + '/' + path);
  }
}
const output = join(root, 'dist');
const stage = mkdtempSync(join(root, '.publish-'));
try {
  for (const file of files) {
    assert(!/^(?:scripts|config|functions|docs|migrations|reports|data|node_modules|dist)\//.test(file), file);
    assert(!file.split('/').some(part => !part || part.startsWith('.')), file);
    const src = join(root, file);
    assert(lstatSync(src).isFile() && realpathSync(src) === src, file);
    if (file.endsWith('.html')) {
      for (const [, url] of read(file).matchAll(/\s(?:href|src|poster|action)=["'](\/[^"']*)["']/gi)) {
        if (/^\/(?:api|go)\//.test(url)) continue;
        const path = decodeURIComponent(new URL(url, 'https://woodcuttool.com').pathname).slice(1);
        assert(files.has(!path || path.endsWith('/') ? path + 'index.html' : path), file + ' missing ' + url);
      }
    }
    mkdirSync(dirname(join(stage, file)), {recursive:true});
    copyFileSync(src, join(stage, file));
  }
  // Replace only an output previously created by this project.
  if (existsSync(output)) {
    assert(!lstatSync(output).isSymbolicLink() && existsSync(join(output, '_routes.json')) && existsSync(join(output, 'sitemap.xml')), 'Unknown dist directory');
    rmSync(output, {recursive:true});
  }
  renameSync(stage, output);
  console.log('Packaged', files.size, 'public files including Pages controls.');
} finally {
  if (existsSync(stage)) rmSync(stage, {recursive:true});
}
