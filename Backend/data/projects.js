const fs = require("fs")
const path = require("path")

const filePath = path.join(__dirname, "projects.json");

const readProjects = () => {
    const text = fs.readFileSync(filePath, "utf-8")
    return JSON.parse(text)
}

const writeProjects = (projects) => {
    fs.writeFileSync(filePath, JSON.stringify(projects, null, 2))
}

module.exports = { readProjects, writeProjects }