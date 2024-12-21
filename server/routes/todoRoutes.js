const express = require('express');
const Todo = require('../models/Todo');

const router = express.Router();

router.get('/todos', async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
});

router.post('/todos', async (req, res) => {
    const newTodo = new Todo({
        task: req.body.task,
        completed: false
    });
    const savedTodo = await newTodo.save();
    res.json(savedTodo);
});

router.delete('/todos/:id', async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: 'Todo deleted' });
});

module.exports = router;
