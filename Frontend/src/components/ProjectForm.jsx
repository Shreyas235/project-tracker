import { useState } from "react";

function ProjectFrom({onAdd}) {
    const [name, setName] = useState("");
    const [status, setStatus] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        fetch("http://localhost:5000/api/projects", {
            method: "post",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, status }),
        })
            .then((res) => res.json())
            .then((newProject) => {
                onAdd(newProject);
                setName("");
                setStatus("")
            })
    }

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