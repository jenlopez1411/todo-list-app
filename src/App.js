import {useState, useEffect} from "react";
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

 //Load taks from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);


  // Save Tasks to LocalStorage 
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
     if (newTask.trim() === "") return;
     setTasks([
        ...tasks,
        {id: Date.now(), text: newTask, completed: false}
     ]);
     setNewTask("");
  };

  const toggleTask = (id) => {
     setTasks(
        tasks.map((task) =>
          task.id === id
            ? {...task, completed: !task.completed}
            : task
        )
     );
  };

  const deleteTask = (id) => {
     setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="container">
      <h1> To-Do List </h1>
      <div className="flower-container">
      <span className="flower" style={{ left: "20px", animationDelay: "0s" }}>🌸</span>
      <span className="flower" style={{ left: "70px", animationDelay: "2s" }}>🌸</span>
      <span className="flower" style={{ left: "150px", animationDelay: "4s" }}>🌸</span>
      <span className="flower" style={{ left: "250px", animationDelay: "8s" }}>🌸</span>
      <span className="flower" style={{ left: "330px", animationDelay: "10s" }}>🌸</span>
      <span className="flower" style={{ left: "450px", animationDelay: "12s" }}>🌸</span>
   <span className="flower" style={{ left: "520px", animationDelay: "14s" }}>🌸</span>
     <span className="flower" style={{ left: "585px", animationDelay: "16s" }}>🌸</span>
      <span className="flower" style={{ left: "643px", animationDelay: "18s" }}>🌸</span>
      <span className="flower" style={{ left: "387px", animationDelay: "20s" }}>🌸</span>
      <span className="flower" style={{ left: "200px", animationDelay: "22s" }}>🌸</span>
      <span className="flower" style={{ left: "110px", animationDelay: "24s" }}>🌸</span>
      </div>
      <div className="input-area">
          <input 
            type="text"
            value={newTask}
            placeholder="Add a task..."
            onChange={(e) =>  setNewTask(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
      </div>

      <ul>
         {tasks.map((task) => (
           <li key={task.id} className={task.completed ? "done" : ""}>
             <span onClick={() => toggleTask(task.id)}>
              {task.text}
             </span>
             <button onClick={() => deleteTask(task.id)}>❌</button> 
           </li>
         ))}
      </ul>
    </div>
  );
}

export default App;
