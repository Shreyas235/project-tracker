const {readProjects, writeProjects} = require("../data/projects");

const getProjects = (req, res) => {
    res.json(readProjects());
};

const addProjects = (req, res) => {
    const projects = readProjects()
    const newProject = {
        id: Date.now(),
        name: req.body.name,
        status: req.body.status,
    };
    projects.push(newProject);
    writeProjects(projects)
    res.status(201).json(newProject);
}

const deleteProjects = (req, res) => {
    const id = Number(req.params.id)
    const projects = readProjects()
    const index = projects.findIndex((p) => p.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Project not found" })
    }

    projects.splice(index, 1)
    writeProjects(projects)
    res.json({ message: "Deleted" })
}

const updateProject = (req, res) => {
  const id = Number(req.params.id);
  const projects = readProjects();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return res.status(404).json({ message: "Project not found" });
  }

  if (req.body.name) project.name = req.body.name;
  if (req.body.status) project.status = req.body.status;

  writeProjects(projects);
  res.json(project);
};

module.exports = { getProjects, addProjects, deleteProjects, updateProject };