import express from "express";
import { booksRouter } from "./controllers/books.controller.js";
import { authorsRouter } from "./controllers/authors.controller.js";
const app = express();
const PORT = 9999;
const HOSTNAME = "localhost";
app.use(express.json());
app.use("/api", booksRouter);
app.use("/api/authors", authorsRouter);
app.listen(PORT, HOSTNAME, () => {
    console.log(`Server is running at http://${HOSTNAME}:${PORT}`);
});
//# sourceMappingURL=index.js.map