import { Router } from "express";
import { createAuthor, deleteAuthor, getAllAuthors, getAuthorById, updateAuthor } from "../services/authors.service.js";
export const authorsRouter = Router();
authorsRouter.get("/", getAllAuthors);
authorsRouter.get("/:id", getAuthorById);
authorsRouter.post("/", createAuthor);
authorsRouter.patch("/:id", updateAuthor);
authorsRouter.delete("/:id", deleteAuthor);
//# sourceMappingURL=authors.controller.js.map