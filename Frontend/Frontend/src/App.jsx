import React, { useEffect, useState } from "react";
import axios from "axios";

import NoteCard from "./components/NoteCard";

import "./App.css";

const App = () => {
  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Fetch Notes
  const fetchNotes = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/notes"
      );

      setNotes(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  // Add Note
  const addNote = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/notes",
        {
          title,
          description,
        }
      );

      setTitle("");
      setDescription("");

      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Note
  const deleteNote = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/notes/${id}`
      );

      fetchNotes();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="container">
      <h1>Employee Notes Dashboard</h1>

      <form onSubmit={addNote} className="form">
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Enter Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
          required
        />

        <button type="submit">Add Note</button>
      </form>


      <div className="notes-container">
        {notes.length > 0 ? (
          notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              deleteNote={deleteNote}
            />
          ))
        ) : (
          <p>No Notes Found</p>
        )}
      </div>
    </div>
  );
};

export default App;