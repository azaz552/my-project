// src/Etudiant.js
import React from "react";
import Notes from "./Notes";

function Etudiant({ etudiant }) {
  return (
    <li className="mb-3">
      <h5>{etudiant.nom}</h5>
      <Notes notes={etudiant.notes} />
    </li>
  );
}

export default Etudiant;
