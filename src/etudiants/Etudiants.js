// src/Etudiants.js
import React from "react";
import Etudiant from "./Etudiant";
import etudiantsData from "./data";

function Etudiants() {
  return (
    <div>
      <h3>Liste des étudiants</h3>
      <ul>
        {etudiantsData.map((e, i) => (
          <Etudiant key={i} etudiant={e} />
        ))}
      </ul>
    </div>
  );
}

export default Etudiants;
