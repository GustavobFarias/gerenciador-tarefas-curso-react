/* eslint-disable react/prop-types */
import { CheckIcon, ChevronRightIcon, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from './Button'

function Tasks({ tasks, onTaskClick, onDeleteTaskClick }) {
    const navigator = useNavigate();

    function onNavegationClick(task) {
        const query = new URLSearchParams();
        query.set("title", task.title);
        query.set("description", task.description)
        navigator(`task?${query.toString()}`)
    }

    return (
        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
            {tasks.map((task) => (
                <li key={task.id} className="flex gap-2">
                    <button
                        onClick={() => onTaskClick(task.id)}
                        className={`w-screen bg-slate-400 flex gap-2 text-left text-white p-2 rounded-md ${task.isCompleted && 'line-through'}`}
                    >
                        {task.isCompleted && <CheckIcon />}
                        {task.title}
                    </button>
                    <Button 
                        onClick={() => onNavegationClick(task)}
                    >
                        <ChevronRightIcon />
                    </Button>
                    <Button 
                        onClick={() => onDeleteTaskClick(task.id)} 
                    >
                        <Trash />
                    </Button>
                </li>
            ))}
        </ul>
    );
}

export default Tasks;