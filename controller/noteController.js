import Note from '../models/Note.js';

export async function getAllNotes(req, res) {
     try{
          const notes = await Note.find().sort({updatedAt: -1});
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
          if(!note){
               res.status(404).send("Not Found")
          }
          res.status(200).json(note);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(404).send("Not Found")
     }
}
export async function createNote(req, res) {
     try{
          const {title, content} = req.body;
          if(!title || !content){
               res.status(400).send("title or content is missing")
          }
          const newNote = new Note({
               title,
               content
          })
          console.log(newNote)
          const note = await Note.create(newNote);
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
          const {title, content} = req.body;
          const newTitle = title || note.title;
          const newContent = content || note.content;

          note.title = newTitle
          note.content = newContent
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
          if(!note) return res.status(404).send("Not Found")
          await note.deleteOne();
          res.status(204).json(note);
     }
     catch(err){
          console.error("Error fetching notes:", err);
          res.status(404).send("Not Found")
     }
     res.status(204).json({message:'Deleted Successfully.'})
}
