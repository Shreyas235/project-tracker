import { useState } from "react";
import { createProject } from "../api/projects";
import "./ProjectForm.css";

function ProjectForm({ onAdd }) {
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !status.trim()) {
      setError("Please fill in both fields.");
      return;
    }

    setError("");
    createProject({ name: name.trim(), status: status.trim() })
      .then((newProject) => {
        onAdd(newProject);
        setName("");
        setStatus("");
      })
      .catch(() => setError("Could not add the project. Try again."));
  };

  return (
    <>
      <form className="project-form" onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Project name"
        />
        <input
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          placeholder="Status"
        />
        <button className="btn primary" type="submit">
          Add project
        </button>
      </form>
      {error && <p className="form-error">{error}</p>}
    </>
  );
}

export default ProjectForm;