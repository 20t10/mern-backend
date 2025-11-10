import Note from '../models/Note.js';

export async function getAllNotes(req, res) {
     try{
          const notes = await Note.find();
          res.status(200).json(notes);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(500).send("Internal Server Error")

     }
}

export async function getOneNote(req, res) {
     try{
          const note = await Note.findById(req.params.id);
          res.status(200).json(note);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(404).send("Not Found")
     }
}
export async function createNote(req, res) {
     try{
          const note = await Note.create(req.body);
          res.status(201).json(note);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(400).send("Bad Request")
     }
}
export async function updateNote(req, res) {
     try{
          const note = await Note.findById(req.params.id);
          note.title = req.body.title;
          note.content = req.body.content;
          await note.save();
          res.status(200).json(note);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(400).send("Bad Request")
     }
}
export async function deleteNote(req, res) {
     try{
          const note = await Note.findById(req.params.id);
          await note.deleteOne();
          res.status(204).json(note);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(404).send("Not Found")
     }
     res.status(204).json({message:'Deleted Successfully.'})
}