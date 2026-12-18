import { useState } from "react";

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
      <div>
        <input value={editName} onChange={(e) => setEditName(e.target.value)} />
        <input
          value={editStatus}
          onChange={(e) => setEditStatus(e.target.value)}
        />
        <button onClick={handleSave}>Save</button>
        <button onClick={() => setIsEditing(false)}>Cancel</button>
      </div>
    );
  }

  return (
    <div>
      <h3>{name}</h3>
      <p>Status: {status}</p>
      <button onClick={() => setIsEditing(true)}>Edit</button>
      <button onClick={() => onDelete(id)}>Delete</button>
    </div>
  );
}

export default ProjectCard;