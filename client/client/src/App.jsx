import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editId, setEditId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Fetch notes
  const fetchNotes = () => {
    axios
      .get("http://localhost:5000/api/notes")
      .then((res) => setNotes(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // CREATE NOTE
  const addNote = () => {
    if (!title || !description) return;

    axios
      .post("http://localhost:5000/api/notes", {
        title,
        description,
      })
      .then(() => {
        setTitle("");
        setDescription("");
        fetchNotes();
      })
      .catch((err) => console.log(err));
  };

  // DELETE NOTE
  const deleteNote = (id) => {
    axios
      .delete(`http://localhost:5000/api/notes/${id}`)
      .then(() => fetchNotes())
      .catch((err) => console.log(err));
  };

  // START EDIT
  const startEdit = (note) => {
    setEditId(note._id);
    setTitle(note.title);
    setDescription(note.description);
    setIsEditing(true);
  };

  // UPDATE NOTE
  const updateNote = () => {
    axios
      .put(`http://localhost:5000/api/notes/${editId}`, {
        title,
        description,
      })
      .then(() => {
        setTitle("");
        setDescription("");
        setEditId(null);
        setIsEditing(false);
        fetchNotes();
      })
      .catch((err) => console.log(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App</h1>

      {/* INPUTS */}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <br />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <br />
      <br />

      {/* BUTTON */}
      {isEditing ? (
        <button onClick={updateNote}>Update Note</button>
      ) : (
        <button onClick={addNote}>Add Note</button>
      )}

      <hr />

      {/* NOTES LIST */}
      {notes.length === 0 ? (
        <p>No notes found</p>
      ) : (
        notes.map((note) => (
          <div
            key={note._id}
            style={{
              border: "1px solid black",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h3>{note.title}</h3>
            <p>{note.description}</p>

            <button onClick={() => startEdit(note)}>Edit</button>
            <button onClick={() => deleteNote(note._id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;