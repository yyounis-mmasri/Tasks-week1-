const libraryBooks = [
  { title: 'Book 1', author: 'Author A', publishedYear: 2018, availability: true },
  { title: 'Book 2', author: 'Author B', publishedYear: 2022, availability: true },
  { title: 'Book 3', author: 'Author C', publishedYear: 2016, availability: false },
  // ... more book objects ...
];
//1
const currentYear = new Date().getFullYear();
console.log(currentYear);

const cutoff = currentYear - 5;
console.log(cutoff);

const availabiletitle = libraryBooks.filter(c=>c.availability&&c.publishedYear>=cutoff)
.map(c=>c.title);
console.log(availabiletitle);

//2
libraryBooks
  .filter(b => b.availability && b.publishedYear >= cutoff)
  .forEach(b => {
    console.log(`${b.title} — ${b.author} (${b.publishedYear})`);
  });

  //3
  const totalAvailable = libraryBooks.reduce(
  (acc, i) => acc + (i.availability ? 1 : 0),
  0
);
console.log(totalAvailable);

//4
const sortedByYearAsc = libraryBooks.toSorted(
  (a, b) => a.publishedYear - b.publishedYear
);
console.log(sortedByYearAsc);

//5
const earliestBook = libraryBooks.reduce((earliest, b) =>
  (earliest === null || b.publishedYear < earliest.publishedYear) ? b : earliest
, null);
console.log(earliestBook);

//6
const fixed2016 = libraryBooks.map(b =>
  b.publishedYear === 2016 ? { ...b, availability: true } : b
);
console.log(fixed2016);

//7
const firstAvailableIndex = libraryBooks.findIndex(b => b.availability);
console.log(firstAvailableIndex);