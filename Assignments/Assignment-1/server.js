const http = require("http");
const fs = require("fs");
const querystring = require("querystring");

const PORT = 3000;

const server = http.createServer((req, res) => {

    // Home page
    if (req.method === "GET" && req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>Student Records</title>
            </head>
            <body>
                <h1>Welcome to Student Records</h1>

                <form method="POST" action="/add-student">
                    <label>Student Name:</label>
                    <input type="text" name="name" required><br><br>

                    <label>Roll Number:</label>
                    <input type="text" name="roll" required><br><br>

                    <label>Course:</label>
                    <input type="text" name="course" required><br><br>

                    <label>Email:</label>
                    <input type="email" name="email" required><br><br>

                    <button type="submit">Add Student</button>
                </form>

                <br>
                <a href="/students">View Student Records</a>
            </body>
            </html>
        `);
    }

    // Add student
    else if (req.method === "POST" && req.url === "/add-student") {

        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {

            const data = querystring.parse(body);

            let students = [];

            // Read existing students
            if (fs.existsSync("students.json")) {
                const fileData = fs.readFileSync("students.json", "utf8");

                if (fileData.trim() !== "") {
                    students = JSON.parse(fileData);
                }
            }

            // Add new student
            students.push({
                name: data.name,
                roll: data.roll,
                course: data.course,
                email: data.email
            });

            // Save student data
            fs.writeFileSync(
                "students.json",
                JSON.stringify(students, null, 2)
            );

            res.writeHead(302, {
                Location: "/students"
            });

            res.end();
        });
    }

    // Display students
    else if (req.method === "GET" && req.url === "/students") {

        let students = [];

        if (fs.existsSync("students.json")) {
            const fileData = fs.readFileSync("students.json", "utf8");

            if (fileData.trim() !== "") {
                students = JSON.parse(fileData);
            }
        }

        let records = "";

        students.forEach((student, index) => {
            records += `
                <tr>
                    <td>${index + 1}</td>
                    <td>${student.name}</td>
                    <td>${student.roll}</td>
                    <td>${student.course}</td>
                    <td>${student.email}</td>
                </tr>
            `;
        });

        res.writeHead(200, { "Content-Type": "text/html" });

        res.end(`
            <html>
            <head>
                <title>Student Records</title>
            </head>

            <body>
                <h1>Student Records</h1>

                <table border="1" cellpadding="10">
                    <tr>
                        <th>S.No.</th>
                        <th>Name</th>
                        <th>Roll Number</th>
                        <th>Course</th>
                        <th>Email</th>
                    </tr>

                    ${records}
                </table>

                <br>
                <a href="/">Add Another Student</a>
            </body>
            </html>
        `);
    }

    // Invalid route
    else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - Page Not Found</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});