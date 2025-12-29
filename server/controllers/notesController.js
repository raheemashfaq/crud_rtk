const Note = require('../models/note.js')


const fetchNotes = async(req,res)=>{
    //find the notes 

    const notes = await Note.find()
    

    // respond with them

    res.json({
        notes
    })

}

const fetchNote = async(req,res)=>{
    //Get id off the url
    const noteId = req.params.id

    // Find the note using that id
    const note = await Note.findById(noteId)
    //Respond with the note
    res.json({note})
}




const createNote = async(req,res)=>{
    // get the sent in data off req body
    // const title =     req.body.title
    // const body = req.body.body
    const {title,body} = req.body
    //create a note with it
   const note =  await Note.create({
        title,
        body,
    })
    //respond with the new note
    res.json({note})
}


const updateNote = async(req,res)=>{
    //Get id off the url
    const noteId = req.params.id

        //Get the data off the req body
      const {title,body} = req.body



    //find and update the record
     await Note.findByIdAndUpdate(noteId,{
        title:title,
        body:body,
    })
    
    //find updated note 
    const note = await Note.findById(noteId)


    //Respond with it
    res.json({note})
}



const deleteNote = async(req,res)=>{
    // get id off url
    const noteId = req.params.id



    //Delete the recod
    await Note.deleteOne({_id:noteId})

    //Respond 
    res.json({success:"Record Deleted"})
}



module.exports = {
    fetchNotes,
    fetchNote,
    createNote,
    updateNote,
    deleteNote,
}