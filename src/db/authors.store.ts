import type { Author } from "../models/authors.model.js";

export const db = {
    nextId: 3,
    authors: [
        { id: 1, name: "Author One", country: "Country A", birthYear: 1980 },
        { id: 2, name: "Author Two", country: "Country B", birthYear: 1990 }
    ] as Author[],
};