const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

// Task Schema
const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema);

// Route: Sare tasks dekhne ke liye
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// Route: Naya task add karne ke liye
router.post('/', async (req, res) => {
  try {
    const newTask = new Task({ title: req.body.title });
    const savedTask = await newTask.save();
    res.json(savedTask);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

// Route: Task delete karne ke liye
router.delete('/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Task deleted' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;