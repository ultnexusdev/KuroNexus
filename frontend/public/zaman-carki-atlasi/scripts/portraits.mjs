import { books } from './catalog.mjs';

const bookOne = new Map([
  ['rand', { file: 'rand', fromChapter: 1 }],
  ['tam', { file: 'tam', fromChapter: 1 }],
  ['mat', { file: 'mat', fromChapter: 1 }],
  ['moiraine', { file: 'moiraine', fromChapter: 2 }],
  ['lan', { file: 'lan', fromChapter: 2 }],
  ['egwene', { file: 'egwene', fromChapter: 3 }],
  ['perrin', { file: 'perrin', fromChapter: 3 }],
  ['nynaeve', { file: 'nynaeve', fromChapter: 3 }],
  ['peddler', { file: 'padan-fain', fromChapter: 3 }],
  ['thom', { file: 'thom-merrilin', fromChapter: 4 }],
  ['baalzamon', { file: 'baalzamon', fromChapter: 14 }],
  ['min', { file: 'min', fromChapter: 15 }],
  ['mordeth', { file: 'mordeth', fromChapter: 19 }],
  ['elyas', { file: 'elyas', fromChapter: 23 }],
  ['geofram', { file: 'geofram-bornhald', fromChapter: 30 }],
  ['loial', { file: 'loial', fromChapter: 36 }],
  ['logain', { file: 'logain', fromChapter: 39 }],
  ['elayne', { file: 'elayne', fromChapter: 40 }],
  ['elaida', { file: 'elaida', fromChapter: 40 }],
  ['morgase', { file: 'morgase', fromChapter: 40 }],
  ['galad', { file: 'galad', fromChapter: 40 }],
  ['gawyn', { file: 'gawyn', fromChapter: 40 }],
  ['green-man', { file: 'green-man', fromChapter: 49 }],
]);

const portraitsByBook = new Map([[1, bookOne]]);

export function portraitAt(bookNumber, chapterNumber, id) {
  if (!books.some(book => book.number === bookNumber)) return null;
  for (const book of books.slice().reverse()) {
    if (book.number > bookNumber || (book.prequel && book.number !== bookNumber)) continue;
    const portrait = portraitsByBook.get(book.number)?.get(id);
    const boundary = book.number === bookNumber ? chapterNumber : book.chapters.at(-1)?.number;
    if (portrait && boundary >= portrait.fromChapter) {
      return new URL('../assets/portraits/book-' + book.number + '/' + portrait.file + '.webp', import.meta.url);
    }
  }
  return null;
}
