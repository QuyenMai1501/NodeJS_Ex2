import { db } from "../db/authors.store.js";
export function getAllAuthors(req, res) {
    res.json(db.authors);
}
;
export function getAuthorById(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ message: "Invalid ID input value." });
    }
    const author = db.authors.find((a) => a.id === id);
    if (!author) {
        return res.status(404).json({ message: `Author with ID ${id} not found.` });
    }
    res.json(author);
}
;
export function createAuthor(req, res) {
    const { name, country, birthYear } = req.body;
    if (!name || !country || !birthYear) {
        return res.status(400).json({ message: "Missing required fields." });
    }
    const currentYear = new Date().getFullYear();
    if (birthYear >= currentYear) {
        return res.status(400).json({ message: "Birth year must be less than the current year." });
    }
    const author = {
        id: db.nextId++,
        name: name,
        country: country,
        birthYear: Number(birthYear),
    };
    db.authors.push(author);
    res.status(201).json(author);
}
;
export function updateAuthor(req, res) {
    const authorId = Number(req.params.id);
    if (!Number.isInteger(authorId) || authorId <= 0) {
        return res.status(400).json({ message: "Invalid ID input value." });
    }
    const author = db.authors.find((a) => a.id === authorId);
    if (!author) {
        return res.status(404).json({ message: `Author with ID ${authorId} not found.` });
    }
    const { name, country, birthYear } = req.body;
    if (birthYear && birthYear >= new Date().getFullYear()) {
        return res.status(400).json({ message: "Birth year must be less than the current year." });
    }
    author.name = name || author.name;
    author.country = country || author.country;
    author.birthYear = birthYear ? Number(birthYear) : author.birthYear;
    res.json(author);
}
;
export function deleteAuthor(req, res) {
    const authorId = Number(req.params.id);
    if (!Number.isInteger(authorId) || authorId <= 0) {
        return res.status(400).json({ message: "Invalid ID input value." });
    }
    const index = db.authors.findIndex((a) => a.id === authorId);
    if (index === -1) {
        return res.status(404).json({ message: `Author with ID ${authorId} not found.` });
    }
    db.authors.splice(index, 1);
    res.status(204).send();
}
;
//# sourceMappingURL=authors.service.js.map