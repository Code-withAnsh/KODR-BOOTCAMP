import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNote,
  getNotes,
  updateNote,
} from "../controllers/note.controller.js";

const noteRouter = Router();

noteRouter.post("/", createNote);
noteRouter.get("/", getNotes);
noteRouter.get("/:id", getNote);
noteRouter.patch("/:id", updateNote);
noteRouter.delete("/:id", deleteNote);

export default noteRouter;
