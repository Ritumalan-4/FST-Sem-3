const requestForm = document.getElementById("requestForm");
const requestsContainer = document.getElementById("requestsContainer");


// GET - Get all requests
async function getRequests() {
    const response = await fetch("/api/requests");
    const requests = await response.json();

    displayRequests(requests);
}


// Display all requests
function displayRequests(requests) {
    requestsContainer.innerHTML = "";

    if (requests.length === 0) {
        requestsContainer.innerHTML = "<p>No requests submitted yet.</p>";
        return;
    }

    requests.forEach(request => {
        const card = document.createElement("div");

        card.className = "request-card";

        card.innerHTML = `
            <h3>Request #${request.id}</h3>

            <p><strong>Student Name:</strong> ${request.studentName}</p>
            <p><strong>Email:</strong> ${request.email}</p>
            <p><strong>Category:</strong> ${request.category}</p>
            <p><strong>Description:</strong> ${request.description}</p>
            <p><strong>Priority:</strong> ${request.priority}</p>

            <div class="action-buttons">

                <button
                    class="edit-btn"
                    onclick="editRequest(${request.id})">
                    Edit
                </button>

                <button
                    class="delete-btn"
                    onclick="deleteRequest(${request.id})">
                    Delete
                </button>

            </div>
        `;

        requestsContainer.appendChild(card);
    });
}


// POST + PUT - Form submit
requestForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const requestData = {
        studentName: document.getElementById("studentName").value,
        email: document.getElementById("email").value,
        category: document.getElementById("category").value,
        description: document.getElementById("description").value,
        priority: document.getElementById("priority").value
    };

    const editId = requestForm.dataset.editId;

    let response;

    if (editId) {

        // PUT - Update request
        response = await fetch(`/api/requests/${editId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        });

    } else {

        // POST - Add new request
        response = await fetch("/api/requests", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(requestData)
        });
    }

    if (response.ok) {

        if (editId) {
            alert("Request updated successfully!");
        } else {
            alert("Request submitted successfully!");
        }

        requestForm.reset();

        delete requestForm.dataset.editId;

        requestForm.querySelector("button").textContent =
            "Submit Request";

        getRequests();
    }
});


// GET - Get single request for editing
async function editRequest(id) {

    const response = await fetch(`/api/requests/${id}`);

    const request = await response.json();

    document.getElementById("studentName").value =
        request.studentName;

    document.getElementById("email").value =
        request.email;

    document.getElementById("category").value =
        request.category;

    document.getElementById("description").value =
        request.description;

    document.getElementById("priority").value =
        request.priority;

    requestForm.dataset.editId = id;

    requestForm.querySelector("button").textContent =
        "Update Request";
}


// DELETE - Delete request
async function deleteRequest(id) {

    const response = await fetch(`/api/requests/${id}`, {
        method: "DELETE"
    });

    if (response.ok) {

        alert("Request deleted successfully!");

        getRequests();
    }
}


// Load all requests when page opens
getRequests();