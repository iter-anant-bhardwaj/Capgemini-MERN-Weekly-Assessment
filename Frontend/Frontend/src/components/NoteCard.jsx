import React from "react";

const NoteCard = ({ note, deleteNote }) => {
  return (
    <div className="card">
      <h2>{note.title}</h2>

      <p>{note.description}</p>

      <small>
        Created At:{" "}
        {new Date(
          note.createdAt
        ).toLocaleDateString()}
      </small>

      <button
        onClick={() => deleteNote(note._id)}
        className="delete-btn"
      >
        Delete
      </button>
    </div>
  );
};

export default NoteCard;