import { useState } from "react";
import "./ProjectCard.css";

function ProjectCard({ id, name, status, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(name);
  const [editStatus, setEditStatus] = useState(status);

  const handleSave = () => {
    onUpdate(id, { name: editName, status: editStatus });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="card">
        <input value={editName} onChange={(e) => setEditName(e.target.value)} />
        <input
          value={editStatus}
          onChange={(e) => setEditStatus(e.target.value)}
        />
        <button className="btn" onClick={handleSave}>Save</button>
        <button className="btn" onClick={() => setIsEditing(false)}>Cancel</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Status: {status}</p>
      <button className="btn" onClick={() => setIsEditing(true)}>Edit</button>
      <button className="btn danger" onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

export default ProjectCard;