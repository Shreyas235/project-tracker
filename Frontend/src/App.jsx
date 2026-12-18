import { useState, useEffect } from "react";
import ProjectCard from "./components/ProjectCard";
import ProjectForm from "./components/ProjectForm";
import { getProjects, deleteProject, updateProject } from "./api/projects";

function App() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProjects()
      .then((data) => setProjects(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAddProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const handleDeleteProject = (id) => {
    deleteProject(id).then(() => {
      setProjects(projects.filter((p) => p.id !== id));
    });
  };

  const handleUpdateProject = (id, updatedData) => {
    updateProject(id, updatedData).then((updated) => {
      setProjects(projects.map((p) => (p.id === id ? updated : p)));
    });
  };

  return (
    <div className="app">
      <h1>Project Tracker</h1>
      <ProjectForm onAdd={handleAddProject} />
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
  );
}

export default App;