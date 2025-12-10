// src/App.js
import React from "react";
import Etudiants from "./Etudiants";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Gestion des Étudiants et Notes</h1>
      <Etudiants />
    </div>
  );
}

export default App;
