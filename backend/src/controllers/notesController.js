import Note from "../models/Notes.js";


//get all notes
export const getAllNotes = async (req,res)=>{
    try {
        const notes = await Note.find().sort({createdAt:-1});
        res.status(200).json(notes);        
    } catch (error) {
        console.error('Error in get all notes',error);
        res.status(500).json({message:"Internal server error"});
    }
}


//get note by id
export const getNoteById = async (req,res)=>{
    try {
        const note = await Note.findById(req.params.id);
        if(!note){
            return res.status(404).json({message:"Note not found"});
        }
        res.status(200).json(note);        
    } catch (error) {
        console.error('Error in get the note',error);
        res.status(500).json({message:"Internal server error"});
    }
}

//add a note
export const addNote = async (req,res)=>{
    try {
        const {title,content} = req.body;
        const note = new Note({title,content});
        const savedNote = await note.save()
        res.status(201).json({message:'Note saved successfully',data:savedNote});       
    } catch (error) {
        console.error('Error in add a note',error);
        res.status(500).json({message:"Error"});
    }
}



//update a note
export const updateNote = async (req,res)=>{
    try {
        const {title,content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content,updatedAt:new Date().toLocaleDateString()},{new:true});
        if(!updateNote){
            return res.status(404).json({message:'Note not found'});
        }
        res.status(200).json({message:"post updated successfully"});       
    } catch (error) {
        console.error('Error in update a note',error);
        res.status(500).json({message:"Error"});
    }
}



//delete a note
export const deleteNote = async (req,res)=>{
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if(!deleteNote){
            return res.status(404).json({message:"Note isn't found"});
        }
        res.status(200).json({message:"note deleted successfully"});       
    } catch (error) {
        res.status(500).json({message:"Error"});
    }
}