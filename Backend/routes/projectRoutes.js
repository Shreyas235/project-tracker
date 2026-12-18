const express = require("express")
const router = express.Router()
const { getProjects, addProjects, deleteProjects, updateProject } = require("../controllers/projectController")

router.get("/", getProjects)
router.post("/", addProjects)
router.delete("/:id", deleteProjects);
router.put("/:id", updateProject);

module.exports = router;