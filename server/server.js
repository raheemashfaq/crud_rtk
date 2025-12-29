//load evn variable
if (process.env.NODE_ENV != "production") {
    require('dotenv').config()
}



const express = require("express")

const cors = require("cors")
const connectToDb = require("./config/connectToDb.js")

const notesController = require("./controllers/notesController.js")


const app = express()


//configure express app
app.use(express.json())
app.use(cors())
//Routing

app.get('/', (req, res) => {
    res.json({
        hello: "world"
    })
})

app.get('/notes', notesController.fetchNotes)


app.get('/notes/:id', notesController.fetchNote)

app.post('/notes', notesController.createNote)

app.put('/notes/:id', notesController.updateNote)

app.delete("/notes/:id", notesController.deleteNote)

connectToDb()
//Start our Server






app.listen(process.env.PORT)