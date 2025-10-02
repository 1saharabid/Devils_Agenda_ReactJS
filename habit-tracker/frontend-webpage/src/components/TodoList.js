import React, { useState } from 'react';
import './TodoList.css';


const TodoList = () => {
    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState('');

    const addTask = () => {
        if (task.trim()) {
            setTasks([...tasks, { text: task, completed: false }]);
            setTask('');
        }
    };

    const toggleTaskCompletion = (index) => {
        setTasks(tasks.map((t, i) =>
            i === index ? { ...t, completed: !t.completed } : t
        ));
    };

    const removeTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    }; 

    React.useEffect(() => {
        const savedTasks = localStorage.getItem('myTodoListTasks');
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    React.useEffect(() => {
        localStorage.setItem('myTodoListTasks', JSON.stringify(tasks));
    }, [tasks]);

    return (
        <div className="todo-list-container">
            {/* Title removed */}
            {/* Input text box removed */}
            {/* Add Task button removed */}
            <ul>
                {tasks.map((t, index) => (
                    <li key={index} style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>
                        {t.text}
                        <button onClick={() => toggleTaskCompletion(index)}>
                            {t.completed ? 'Undo' : 'Complete'}
                        </button>
                        <button onClick={() => removeTask(index)}>Remove</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;