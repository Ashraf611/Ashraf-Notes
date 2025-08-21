import express from "express";
import {getAllNotes,addNote,updateNote,deleteNote,getNoteById} from "../controllers/notesController.js";
const router = express.Router();

//show all notes
router.get("/", getAllNotes);

//show a specific note
router.get("/:id", getNoteById);

//create a note
router.post("/", addNote);

//update a note
router.put("/:id", updateNote);

//delete a note
router.delete("/:id", deleteNote);

export default router;
