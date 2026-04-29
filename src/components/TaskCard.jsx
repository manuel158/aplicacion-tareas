import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskCard({ task }) {
  const { deleteTask } = useContext(TaskContext);

  return (
    <div
      className={`bg-yellow-200 text-black p-4 rounded-md shadow-2xl shadow-yellow-600 transform 
      ${task.id % 2 === 0 ? "rotate-2" : "-rotate-2"}`}
    >
      <h1 className="text-xl font-bold capitalize">{task.title}</h1>
      <p className="text-gray-700">{task.description}</p>
      <button
        className="bg-red-500 px-2 py-1 rounded-md mt-4 hover:bg-red-400"
        onClick={() => deleteTask(task.id)}
      >
        eliminar
      </button>
    </div>
  );
}

export default TaskCard;



