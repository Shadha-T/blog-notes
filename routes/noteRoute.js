import express from "express";
import Note from "../models/Note.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();



router.post("/", authMiddleware, async (req, res) => {
  const { title, content } = req.body;

  const note = await Note.create({
    user: req.user,
    title,content});

  res.json(note);
});



router.get("/", authMiddleware, async (req, res) => {
  const notes = await Note.find({ user: req.user });
  res.json(notes);
});



router.delete("/:id", authMiddleware, async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.id,
    user: req.user
  });

  if (!note)
    return res.status(404).json({ message: "Note not found" });

  res.json({ message: "Note deleted" });
});

export default router;