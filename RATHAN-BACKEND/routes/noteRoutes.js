const express = require("express");

const {
createNote,
getNotes,
getNoteById,
updateNote,
deleteNote,
} = require("../controllers/noteController");

const router = express.Router();

// Create Note & Get All Notes
router.route("/")
.post(createNote)
.get(getNotes);

// Get Single Note, Update Note, Delete Note
router.route("/:id")
.get(getNoteById)
.put(updateNote)
.delete(deleteNote);

module.exports = router;
