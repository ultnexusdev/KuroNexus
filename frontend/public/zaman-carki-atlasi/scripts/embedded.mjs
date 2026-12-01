import { mountAtlas } from './atlas.mjs';

export async function mountEmbeddedAtlas(host, signal) {
  const asset = name => new URL('../' + name, import.meta.url).href;
  const response = await fetch(asset('index.html'), { signal });
  if (!response.ok) throw new Error('Atlas markup could not be loaded');
  const source = new DOMParser().parseFromString(await response.text(), 'text/html');
  if (signal.aborted) return;

  const atlas = source.getElementById('atlas');
  const body = source.body;
  const section = source.createElement('section');
  section.id = atlas.id;
  section.className = atlas.className;
  const book = source.createElement('h3');
  book.id = 'book-title';
  book.textContent = atlas.firstElementChild.textContent;
  atlas.firstElementChild.replaceWith(book);
  section.append(...atlas.childNodes);
  atlas.replaceWith(section);
  body.querySelector('.skip').remove();
  body.querySelector('.brand').remove();
  for (const image of body.querySelectorAll('img[src]')) {
    image.src = asset(image.getAttribute('src'));
  }

  const root = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  const sheets = ['atlas.css', 'atlas-embedded.css'].map(name => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = asset(name);
    return link;
  });
  const ready = sheets.map(link => new Promise((resolve, reject) => {
    link.onload = resolve;
    link.onerror = reject;
  }));
  root.replaceChildren(...sheets, ...body.children);
  await Promise.all(ready);
  if (!signal.aborted) mountAtlas(root, signal);
}
