
import { useEffect, useState } from "react";

function App() {
    const [requests, setRequests] = useState([]);

    const [formData, setFormData] = useState({
        studentName: "",
        email: "",
        category: "",
        description: "",
        priority: "Medium"
    });

    const [editingId, setEditingId] = useState(null);

    // Get all requests
    const fetchRequests = async () => {
        try {
            const response = await fetch("http://localhost:3000/api/requests");
            const data = await response.json();
            setRequests(data);
        } catch (error) {
            console.log("Error fetching requests:", error);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Add or update request
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const url = editingId
                ? `http://localhost:3000/api/requests/${editingId}`
                : "http://localhost:3000/api/requests";

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert(
                    editingId
                        ? "Request updated successfully!"
                        : "Request submitted successfully!"
                );

                setFormData({
                    studentName: "",
                    email: "",
                    category: "",
                    description: "",
                    priority: "Medium"
                });

                setEditingId(null);
                fetchRequests();
            }
        } catch (error) {
            console.log("Error:", error);
        }
    };

    // Edit request
    const handleEdit = (request) => {
        setEditingId(request.id);

        setFormData({
            studentName: request.studentName,
            email: request.email,
            category: request.category,
            description: request.description,
            priority: request.priority
        });
    };

    // Delete request
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this request?")) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:3000/api/requests/${id}`,
                {
                    method: "DELETE"
                }
            );

            if (response.ok) {
                alert("Request deleted successfully!");
                fetchRequests();
            }
        } catch (error) {
            console.log("Error deleting request:", error);
        }
    };

    // Cancel editing
    const handleCancel = () => {
        setEditingId(null);

        setFormData({
            studentName: "",
            email: "",
            category: "",
            description: "",
            priority: "Medium"
        });
    };

    return (
        <div className="container">

            <h1>Campus Help Desk</h1>

            <p className="subtitle">
                Submit and manage your campus-related problems
            </p>

            {/* Form */}

            <div className="form-card">

                <h2>
                    {editingId ? "Update Request" : "Submit New Request"}
                </h2>

                <form onSubmit={handleSubmit}>

                    <label>Student Name</label>
                    <input
                        type="text"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    <label>Category</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Academic">Academic</option>
                        <option value="Hostel">Hostel</option>
                        <option value="Library">Library</option>
                        <option value="Technical">Technical</option>
                        <option value="Transport">Transport</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Problem Description</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Describe your problem"
                        rows="4"
                        required
                    ></textarea>

                    <label>Priority</label>
                    <select
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>

                    <div className="buttons">

                        <button type="submit">
                            {editingId ? "Update Request" : "Submit Request"}
                        </button>

                        {editingId && (
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                        )}

                    </div>

                </form>

            </div>

            {/* Requests */}

            <div className="requests-section">

                <h2>All Requests</h2>

                {requests.length === 0 ? (
                    <p>No requests available.</p>
                ) : (
                    <div className="request-list">

                        {requests.map((request) => (

                            <div className="request-card" key={request.id}>

                                <div className="request-header">

                                    <h3>
                                        #{request.id} - {request.studentName}
                                    </h3>

                                    <span className={`priority ${request.priority.toLowerCase()}`}>
                                        {request.priority}
                                    </span>

                                </div>

                                <p>
                                    <strong>Email:</strong> {request.email}
                                </p>

                                <p>
                                    <strong>Category:</strong> {request.category}
                                </p>

                                <p>
                                    <strong>Description:</strong>{" "}
                                    {request.description}
                                </p>

                                <div className="card-buttons">

                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(request)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(request.id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))}

                    </div>
                )}

            </div>

        </div>
    );
}

export default App;
