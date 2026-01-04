// Import React hooks for state management and side effects
import { useEffect, useState } from "react";

// Import API functions for tasks CRUD operations
import {
    getTasks,
    createTask,
    deleteTask,
    updateTask
} from "../services/api";

// Tasks page component
export default function Tasks() {

    // State to store the list of tasks
    const [tasks, setTasks] = useState([]);

    // State for new task input fields
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("pending");

    // State for editing an existing task
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editStatus, setEditStatus] = useState("pending");

    // Fetch tasks when the component is first rendered
    useEffect(() => {
        const token = localStorage.getItem("token");
        getTasks(token).then(setTasks);
    }, []);

    // Handle user logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        window.location.reload();
    };

    // Handle new task submission
    const handleAddTask = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem("token");

        const newTask = await createTask(
            { title, description, status },
            token
        );

        setTasks([...tasks, newTask]);

        // Reset form fields
        setTitle("");
        setDescription("");
        setStatus("pending");
    };

    // Handle task deletion
    const handleDelete = async (id) => {
        const token = localStorage.getItem("token");
        await deleteTask(id, token);
        setTasks(tasks.filter(task => task._id !== id));
    };

    // Handle task update (full edit)
    const handleUpdate = async (id) => {
        const token = localStorage.getItem("token");

        const updatedTask = await updateTask(
            id,
            {
                title: editTitle,
                description: editDescription,
                status: editStatus
            },
            token
        );

        setTasks(tasks.map(task =>
            task._id === id ? updatedTask : task
        ));

        // Exit edit mode
        setEditingId(null);
    };

    return (
        <div className="p-6 max-w-xl mx-auto">

            {/* Logout button */}
            <button
                onClick={handleLogout}
                className="mb-4 text-red-500 underline"
            >
                Logout
            </button>

            <h1 className="text-2xl mb-4">My Tasks</h1>

            {/* Form to add a new task */}
            <form onSubmit={handleAddTask} className="mb-6 border p-4 rounded">

                <input
                    className="border p-2 w-full mb-2"
                    placeholder="Task title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                />

                <textarea
                    className="border p-2 w-full mb-2"
                    placeholder="Task description"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                />

                <select
                    className="border p-2 w-full mb-2"
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option value="pending">Pending</option>
                    <option value="done">Done</option>
                </select>

                <button className="bg-green-500 text-white px-4 py-2 w-full">
                    Add Task
                </button>
            </form>

            {/* Render tasks list */}
            {tasks.map(task => (
                <div key={task._id} className="border p-3 mb-2 rounded">

                    {editingId === task._id ? (
                        <>
                            {/* Edit title */}
                            <input
                                className="border p-2 w-full mb-2"
                                value={editTitle}
                                onChange={e => setEditTitle(e.target.value)}
                            />

                            {/* Edit description */}
                            <textarea
                                className="border p-2 w-full mb-2"
                                value={editDescription}
                                onChange={e => setEditDescription(e.target.value)}
                            />

                            {/* Edit status */}
                            <select
                                className="border p-2 w-full mb-2"
                                value={editStatus}
                                onChange={e => setEditStatus(e.target.value)}
                            >
                                <option value="pending">Pending</option>
                                <option value="done">Done</option>
                            </select>

                            <button
                                onClick={() => handleUpdate(task._id)}
                                className="text-green-600 text-sm mr-4"
                            >
                                Save
                            </button>

                            <button
                                onClick={() => setEditingId(null)}
                                className="text-gray-500 text-sm"
                            >
                                Cancel
                            </button>
                        </>
                    ) : (
                        <>
                            <h2 className="font-bold">{task.title}</h2>
                            <p>{task.description}</p>

                            <span className="text-sm text-gray-600">
                                Status: {task.status}
                            </span>

                            <div className="mt-2">
                                <button
                                    onClick={() => {
                                        setEditingId(task._id);
                                        setEditTitle(task.title);
                                        setEditDescription(task.description);
                                        setEditStatus(task.status);
                                    }}
                                    className="text-blue-500 text-sm mr-4"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => handleDelete(task._id)}
                                    className="text-red-500 text-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

