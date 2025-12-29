import { useEffect, useState } from 'react'

import './App.css'
import axios from 'axios'

function App() {
  const [notes, setNotes] = useState([])
  const [createForm, setCreateForm] = useState({
    title: "",
    body: "",
  })
  const [updateForm, setUpdateForm] = useState({
    _id:"",
    title: "",
    body: "",
  })
  useEffect(() => {
    fetchNotes()
  }, [])
  //functions
  const fetchNotes = async () => {
    const res = await axios.get('http://localhost:3000/notes')
    console.log(res)
    setNotes(res.data.notes)
  }


  const updateCreateNotes = (e) => {
    const { name, value } = e.target
    setCreateForm(values => ({
      ...values,
      [name]: value
    }))
  }

  const createNote = async (e) => {
    e.preventDefault()
    //create a note 
    const res = await axios.post('http://localhost:3000/notes', createForm)
    //update state
    setNotes([res.data.note, ...notes])
    //clear state
    setCreateForm({ title: "", body: "" })
  }

    const updateUpdateNotes = (e) => {
    const { name, value } = e.target
    setUpdateForm(values => ({
      ...values,
      [name]: value
    }))
  }

  const handleUpdate = (item)=>{
    console.log(item)
    setUpdateForm({title:item.title,body:item.body,_id:item._id})
  }

  const updateNote = async(e)=>{
    e.preventDefault()
    const {title , body} = updateForm
    //send the update request
   const res =await  axios.put(`http://localhost:3000/notes/${updateForm._id}`,{title,body})
   console.log(res)
    //update state
    const newNotes = [...notes]
    const nodeIndex = notes.findIndex(note=>{
      return note._id === updateForm._id
    })
    newNotes[nodeIndex] = res.data.note
    setNotes(newNotes)
    setUpdateForm({title:"",body:""})
  }


  const handleDelete = (item) => {
    const res = axios.delete(`http://localhost:3000/notes/${item._id}`)
    // console.log(res)
    setNotes(notes.filter((the) => the._id !== item._id))
  }
  return (
    <>
     <h1>Notes</h1>
      {Array.isArray(notes) &&
        notes.map(item =>
          <div key={item._id} style={{ display: "flex" }}>
            <h1>{item.title}</h1>
            <h1>{item.body}</h1>
            <button onClick={() => handleDelete(item)}>Delete</button>
            <button onClick={() => handleUpdate(item)}>Update</button>
          </div>
       )
      }
      
    {updateForm._id && <div>
            <h2>Update Note</h2>
      <form onSubmit={updateNote} >
        <input
          name='title'
          type='text'
          value={updateForm.title}
          onChange={updateUpdateNotes}
        />
        <textarea
          name='body'
          value={updateForm.body}
          onChange={updateUpdateNotes}
        />
        <button>Update</button>
      </form>
</div>
}

  {!updateForm._id && <div>
      <h2>post data</h2>
      
      <form onSubmit={createNote}>
        <input
          name='title'
          type='text'
          value={createForm.title}
          onChange={updateCreateNotes}
        />
        <textarea
          name='body'
          value={createForm.body}
          onChange={updateCreateNotes}
        />
        <button >Submit</button>
      </form>
</div>}
    </>
  )
}

export default App
