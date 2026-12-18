import { useState } from "react";
import { createProject } from "../api/projects";

function ProjectFrom({ onAdd }) {
    const [name, setName] = useState("");
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        createProject({ name, status }).then((newProject) => {
            onAdd(newProject);
            setName("");
            setStatus("");
        });
    };

    return (
        <form onSubmit={handleSubmit}>
            <input value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Project Name"
            />
            <input value={status}
                onChange={(e) => setStatus(e.target.value)}
                placeholder="Status"
            />
            <button type="submit">Add Project</button>
        </form>
    )
}

export default ProjectFrom;