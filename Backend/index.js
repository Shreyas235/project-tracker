const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello from backend");
});

const projectRoutes = require("./routes/projectRoutes")
app.use("/api/projects", projectRoutes)

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
