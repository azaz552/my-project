import  { useState } from "react";
import "./App.css";

function App() {
const [task, setTask] = useState(""); // Texte du champ input
const [tasks, setTasks] = useState([]); // Liste des tâches
const [editingId, setEditingId] = useState(null); // ID de la tâche en édition

// Ajouter ou Modifier une tâche
const handleAdd = (e) => {
e.preventDefault();
const text = task.trim();
if (!text) return;


if (editingId) {
  // Modification
  setTasks((prev) =>
    prev.map((t) => (t.id === editingId ? { ...t, text } : t))
  );
  setEditingId(null); // sortir du mode édition
} else {
  // Ajout
  setTasks((prev) => [{ id: Date.now(), text, done: false }, ...prev]);
}

setTask(""); // réinitialiser le champ


};

// Supprimer une tâche
const deleteTodo = (id) => {
setTasks((prev) => prev.filter((t) => t.id !== id));
};

// Cliquer sur Modifier = remplir le champ input
const handleEdit = (t) => {
setTask(t.text);
setEditingId(t.id);
};

// Marquer comme fait ou non
const toggleDone = (id) => {
setTasks((prev) =>
prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
);
};

return (
 <div className="container">
   <h1 className="title">Ma TodoList</h1>


  <div className="input-group">
    <input
      type="text"
      value={task}
      onChange={(e) => setTask(e.target.value)}
      placeholder="Ajouter une tâche..."
    />
    <button
      onClick={handleAdd}
      style={{
        backgroundColor: editingId ? "gold" : "blue", // jaune = modifier, bleu = ajouter
      }}
    >
      {editingId ? "Modifier" : "Ajouter"}
    </button>
  </div>

  <ul className="task-list">
    {tasks.map((t) => (
      <li key={t.id} className="task-item">
        <span
          onClick={() => toggleDone(t.id)}
          style={{
            textDecoration: t.done ? "line-through" : "none",
            cursor: "pointer",
          }}
        >
          {t.text}
        </span>
        <div className="buttons">
          <button
            onClick={() => handleEdit(t)}
            style={{ backgroundColor: "blue", color: "white" }}
          >
            ✏️
          </button>
          <button
            onClick={() => deleteTodo(t.id)}
            style={{ backgroundColor: "red", color: "white" }}
          >
            ❌
          </button>
        </div>
      </li>
    ))}
  </ul>
</div>


);
}


export default App;
