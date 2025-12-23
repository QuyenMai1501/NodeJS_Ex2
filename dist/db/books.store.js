export const db = {
    nextId: 3,
    books: [],
};
db.books.push({
    id: 1,
    title: "NodeJS - Part 1",
    author: { id: 1, name: "Ryan Dahl", country: "USA", birthYear: 1981 },
    description: "Learn NodeJS Basic Syntax",
    year: 2009,
}, {
    id: 2,
    title: "NodeJS - Part 2",
    author: { id: 1, name: "Ryan Dahl", country: "USA", birthYear: 1981 },
    description: "Learn NodeJS Advanced Syntax",
    year: 2010,
});
//# sourceMappingURL=books.store.js.map