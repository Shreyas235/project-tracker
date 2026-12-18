import { useState, useEffect } from "react";
import ProjectCard from "./components/ProjectCard";
import ProjectFrom from "./components/ProjectForm";

// const projects = [
//   { id: 1, name: "Protfolio", status: "in progress" },
//   { id: 2, name: "Project Tracker", status: "learning" },
// ]

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("http://localhost:5000/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load projects");
        return res.json();
      })
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleAddProject = (newProject) => {
    setProjects([...projects, newProject])
  }

  const handleDeleteProject = (id) => {
    fetch(`http://localhost:5000/api/projects/ ${id}`, {
      method: "DELETE",
    }).then(() => {
      setProjects(projects.filter((project) => project.id !== id))
    })
  }

  const handleUpdateProject = (id, updatedData) => {
    fetch(`http://localhost:5000/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    })
      .then((res) => res.json())
      .then((updatedProject) => {
        setProjects(
          projects.map((p) => (p.id === id ? updatedProject : p))
        );
      });
  };

  return (
    <div>
      <h1>Project Tracker</h1>
      <ProjectFrom onAdd={handleAddProject} />
      {loading && <p>Loading...</p>}
      {error && <p>Something went wrong: {error}</p>}
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          id={project.id}
          name={project.name}
          status={project.status}
          onDelete={handleDeleteProject}
          onUpdate={handleUpdateProject}
        />
      ))}
    </div>
  )
}

export default App;