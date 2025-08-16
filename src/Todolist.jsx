import { useState } from "react";

function Todolist() {
  const [tasks, setTasks] = useState([
    "Get to work",
    "Eat Breakfast",
    "Walk the dog",
  ]);
  const [newtasks, setNewtasks] = useState("");

  function addTask() {
    if (newtasks.trim() !== "") {
      setTasks((t) => [...t, newtasks]);
      setNewtasks("");
    }
  }
  function handleInputtask(event) {
    setNewtasks(event.target.value);
  }
  function deleteTask(index) {
    const updatedList = tasks.filter((_, i) => i !== index);
    setTasks(updatedList);
  }
  function moveUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index - 1]] = [
        updatedTasks[index - 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index], updatedTasks[index + 1]] = [
        updatedTasks[index + 1],
        updatedTasks[index],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <div>
      <h1>To-Do-List</h1>
      <input
        type="text"
        placeholder="Enter a tasks..."
        value={newtasks}
        onChange={handleInputtask}
      />
      <button className="add-btn" onClick={addTask}>
        Add
      </button>
      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="span-tag">
                {task}
                </span>
            <button className="delete-btn" onClick={() => deleteTask(index)}>
              Delete
            </button>
            <button className="move-up" onClick={() => moveUp(index)}>
              👆
            </button>
            <button className="move-down" onClick={() => moveDown(index)}>
              👇
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Todolist;
