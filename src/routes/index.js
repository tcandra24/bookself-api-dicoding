import { Router } from "express";
import { index, store, show, update, destroy } from "../controllers/book.js";

const router = Router();

router.get("/books", (req, res) => index(req, res));

router.post("/books", (req, res) => store(req, res));

router.get("/books/:id", (req, res) => show(req, res));

router.put("/books/:id", (req, res) => update(req, res));

router.delete("/books/:id", (req, res) => destroy(req, res));

export default router;
