const Note = require("../models/Note");

// Create Note
const createNote = async (req, res) => {
try {
const { title, content } = req.body;


const note = await Note.create({
  title,
  content,
});

res.status(201).json(note);


} catch (error) {
res.status(500).json({ message: error.message });
}
};

// Get All Notes
const getNotes = async (req, res) => {
try {
const notes = await Note.find().sort({ createdAt: -1 });


res.status(200).json(notes);


} catch (error) {
res.status(500).json({ message: error.message });
}
};

// Get Single Note
const getNoteById = async (req, res) => {
try {
const note = await Note.findById(req.params.id);


if (!note) {
  return res.status(404).json({ message: "Note not found" });
}

res.status(200).json(note);


} catch (error) {
res.status(500).json({ message: error.message });
}
};

// Update Note
const updateNote = async (req, res) => {
try {
const note = await Note.findById(req.params.id);


if (!note) {
  return res.status(404).json({ message: "Note not found" });
}

const updatedNote = await Note.findByIdAndUpdate(
  req.params.id,
  req.body,
  {
    new: true,
    runValidators: true,
  }
);

res.status(200).json(updatedNote);


} catch (error) {
res.status(500).json({ message: error.message });
}
};

// Delete Note
const deleteNote = async (req, res) => {
try {
const note = await Note.findById(req.params.id);


if (!note) {
  return res.status(404).json({ message: "Note not found" });
}

await note.deleteOne();

res.status(200).json({
  message: "Note deleted successfully",
});


} catch (error) {
res.status(500).json({ message: error.message });
}
};

module.exports = {
createNote,
getNotes,
getNoteById,
updateNote,
deleteNote,
};
