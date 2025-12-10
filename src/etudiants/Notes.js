// src/Notes.js
import React from "react";

function Notes({ notes }) {
  const moyenne =
    notes.length > 0
      ? (notes.reduce((s, n) => s + n, 0) / notes.length).toFixed(2)
      : 0;

  return (
    <div>
      <ul>
        {notes.map((n, i) => (
          <li key={i}>Note {i + 1} : {n}</li>
        ))}
      </ul>
      <p><strong>Moyenne :</strong> {moyenne}</p>
    </div>
  );
}

export default Notes;
