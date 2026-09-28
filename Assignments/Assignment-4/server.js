import express from "express";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const filePath = "./requests.json";

// Get all requests
app.get("/api/requests", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading requests" });
        }

        res.json(JSON.parse(data));
    });
});

// Get request by ID
app.get("/api/requests/:id", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading requests" });
        }

        const requests = JSON.parse(data);
        const id = Number(req.params.id);

        const request = requests.find(item => item.id === id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        res.json(request);
    });
});

// Add new request
app.post("/api/requests", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading requests" });
        }

        const requests = JSON.parse(data);

        const newRequest = {
            id: requests.length > 0
                ? requests[requests.length - 1].id + 1
                : 1,
            studentName: req.body.studentName,
            email: req.body.email,
            category: req.body.category,
            description: req.body.description,
            priority: req.body.priority
        };

        requests.push(newRequest);

        fs.writeFile(filePath, JSON.stringify(requests, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Error saving request" });
            }

            res.status(201).json(newRequest);
        });
    });
});

// Update request
app.put("/api/requests/:id", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading requests" });
        }

        const requests = JSON.parse(data);
        const id = Number(req.params.id);

        const index = requests.findIndex(item => item.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Request not found" });
        }

        requests[index] = {
            id: id,
            studentName: req.body.studentName,
            email: req.body.email,
            category: req.body.category,
            description: req.body.description,
            priority: req.body.priority
        };

        fs.writeFile(filePath, JSON.stringify(requests, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Error updating request" });
            }

            res.json(requests[index]);
        });
    });
});

// Delete request
app.delete("/api/requests/:id", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Error reading requests" });
        }

        let requests = JSON.parse(data);
        const id = Number(req.params.id);

        const newRequests = requests.filter(item => item.id !== id);

        if (requests.length === newRequests.length) {
            return res.status(404).json({ message: "Request not found" });
        }

        fs.writeFile(
            filePath,
            JSON.stringify(newRequests, null, 2),
            (err) => {
                if (err) {
                    return res.status(500).json({
                        message: "Error deleting request"
                    });
                }

                res.json({ message: "Request deleted successfully" });
            }
        );
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});