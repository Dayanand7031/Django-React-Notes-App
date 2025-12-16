import { useState, useEffect } from "react"
import api from "../api"
import Note from "../components/Note";
import "../styles/Notes.css"

function Home(){
    const [notes, setNotes] =useState([]);
    const [content, setContent] = useState("")
    const [title,setTitle] = useState("")


    useEffect(()=>{
       getNotes()
        },[]) 

    const getNotes = () =>{
        api.get("/api/notes/")
        .then((res)=>res.data)
        .then((data)=> {setNotes(data) ; console.log(data)})
        .catch((error)=>alert(error))
    };


    const deleteNote = (id) =>{
        api
            .delete(`/api/notes/delete/${id}/`)
            .then((res) =>{
                if(res.status === 204) alert ("Note Deleted ");
                else alert("Failed to delete note");
                getNotes();

            })
            .catch((error)=> alert(error));
       
    };

    const createNote = (e) =>{
        e.preventDefault();
        api
            .post("/api/notes/", {content, title})
            .then((res)=>{
                if(res.status === 201) alert("Note created");
                else alert("Failed to make note .")
                getNotes();
            })
            .catch((err)=> alert(err));
        
    };

    return <div>

        <div className="notes-container">
            <h2 className="section-title">Notes</h2>

            <div className="notes-list">
                {notes.map((note) => (
                    <Note
                        key={note.id}
                        note={note}
                        onDelete={deleteNote}
                    />
                ))}
            </div>

            <h2 className="section-title">Create a Note</h2>

            <form className="note-form" onSubmit={createNote}>
                <label htmlFor="title">Title</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label htmlFor="content">Content</label>
                <textarea
                    id="content"
                    name="content"
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <button type="submit">Add Note</button>
            </form>
        </div>
    </div>
}


export default Home