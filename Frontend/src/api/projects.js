const API_URL = import.meta.env.VITE_API_URL;

export const getProjects = () =>
  fetch(`${API_URL}/api/projects`).then((res) => {
    if (!res.ok) throw new Error("Failed to load projects");
    return res.json();
  });

export const createProject = (project) =>
  fetch(`${API_URL}/api/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  }).then((res) => res.json());

export const updateProject = (id, project) =>
  fetch(`${API_URL}/api/projects/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(project),
  }).then((res) => res.json());

export const deleteProject = (id) =>
  fetch(`${API_URL}/api/projects/${id}`, { method: "DELETE" });