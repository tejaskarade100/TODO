import React, { useState, useEffect } from 'react';
import axios from 'axios';

function TodoList() {
    const [todos, setTodos] = useState([]);

    useEffect(() => {
        axios.get('/api/todos')
            .then(response => setTodos(response.data))
            .catch(error => console.error(error));
    }, []);

    const deleteTodo = (id) => {
        axios.delete(`/api/todos/${id}`)
            .then(() => setTodos(todos.filter(todo => todo._id !== id)))
            .catch(error => console.error(error));
    };

    return (
        <div>
            <h2>Todo List</h2>
            <ul>
                {todos.map(todo => (
                    <li key={todo._id}>
                        {todo.task} <button onClick={() => deleteTodo(todo._id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;
