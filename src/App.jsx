import { useEffect, useState } from "react";
const BACKEND = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    fetch(`${BACKEND}/tasks`)
      .then((res) => res.json())
      .then(setTasks)
      .catch((err) => console.error("Fetch tasks error:", err));
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;
    try {
      const res = await fetch(`${BACKEND}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: newTask }),
      });
      const data = await res.json();
      setTasks((prev) => [data, ...prev]);
      setNewTask("");
    } catch (err) {
      console.error("Add task error:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${BACKEND}/tasks/${id}`, { method: "DELETE" });
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete task error:", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen bg-gray-100 p-8">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-6">Task Manager</h1>
        <div className="flex mb-4">
          <input
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="flex-1 border p-2 rounded-l-md"
            placeholder="Enter new task..."
          />
          <button onClick={addTask} className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700">
            Add
          </button>
        </div>
        <ul>
          {tasks.map((task) => (
            <li key={task.id} className="flex justify-between items-center bg-white p-3 rounded shadow mb-2">
              <span>{task.text}</span>
              <button onClick={() => deleteTask(task.id)} className="text-red-500 font-bold hover:text-red-700">✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default App;
