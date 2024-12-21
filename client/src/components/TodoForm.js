import React, { useState } from 'react';
import axios from 'axios';

function TodoForm({ onAdd }) {
    const [task, setTask] = useState('');

    const addTodo = () => {
        if (task) {
            axios.post('/api/todos', { task })
                .then(response => {
                    onAdd(response.data);
                    setTask('');
                })
                .catch(error => console.error(error));
        }
    };

    return (
        <div>
            <input
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                placeholder="Enter your task..."
            />
            <button onClick={addTodo}>Add Todo</button>
        </div>
    );
}

export default TodoForm;
