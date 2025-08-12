// Taskflow - Kanban Task Management API
// GET request - /tasks
// POST request - /tasks

const express = require("express");
const fs = require("fs");
const cors = require("cors");

const server = express();
server.use(cors());
server.use(express.json());


// Get all tasks
server.get("/tasks", (req, res) => {
    fs.readFile("./data.json", "utf8", (err, data) => {
        if (err) {
            console.log("Some error happened");
            res.status(500).send("Error reading file");
        } else {
            const tasks = JSON.parse(data);
            res.status(200).json(tasks);
        }
    });
});


// Add a new task
server.post("/tasks", (req, res) => {
    const newTask = req.body;
    fs.readFile("./data.json", "utf8", (err, data) => {
        if (err) {
            console.log("Some error happened");
            res.status(500).send("Error reading file");
        } else {
            const tasks = JSON.parse(data);
            tasks.push(newTask);

            fs.writeFile(
                "./data.json",
                JSON.stringify(tasks, null, 2),
                (err) => {
                    if (err) {
                        res.status(500).send("Error writing file");
                    } else {
                        res.status(200).send("Task added successfully");
                    }
                }
            );
        }
    });
});


server.listen(3000, () => {
    console.log("Taskflow server is running on port 3000");
});
