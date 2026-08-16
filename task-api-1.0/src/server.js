const express = require("express");
const logger = require("./middleware/logger.middleware");

const app = express();
app.use(express.json());
app.use(logger);


const PORT = 3000;
app.get("/", (req, res) => {
    res.send("Hello Node.js");
});

app.get("/hello", (req, res) => {
    res.json({
        message: "Hello Shovon"
    });
});

app.get("/tasks/:id", (req, res) => {

    console.log(req.params.id);

    res.json({
        taskId: req.params.id
    });
});
app.get("/tasks", (req, res) => {

    console.log(req.query.status);

    res.json({
        status: req.query.status
    });
});

app.post("/users", (req, res) => {
    console.log(req.body);
});
app.post("/tasks", (req, res) => {

    console.log(req.body);

    res.json({
        message: "Task received",
        task: req.body
    });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});