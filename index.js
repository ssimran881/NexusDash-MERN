const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors());

// 1. MONGODB ATLAS CONNECTION
// Note: Yahan apni Atlas string dhyan se check karein (Password: siman1234)
const dbURI = "mongodb+srv://ssharma59034:simrannexus123@cluster0.fr3bu.mongodb.net/?appName=Cluster0";

mongoose.connect(dbURI)
  .then(() => console.log("✅ MongoDB Connected (Cloud Atlas)!"))
  .catch(err => console.log("❌ DB Connection Error:", err.message));

// 2. SCHEMAS
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});
const User = mongoose.model('User', userSchema);

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true }
});
const Task = mongoose.model('Task', taskSchema);

// --- AUTH ROUTES ---

// Signup Route (With Bcrypt Hashing)
app.post('/api/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword });
    await newUser.save();
    res.status(201).json({ message: "User created!" });
  } catch (err) {
    res.status(500).json({ error: "Signup failed" });
  }
});

// Login Route (With JWT)
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      const token = jwt.sign({ userId: user._id }, 'NexusDash_Secret_123', { expiresIn: '1h' });
      res.json({ token, user: { name: user.name, email: user.email } });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ error: "Login failed" });
  }
});

// --- TASK ROUTES (CRUD) ---

// Get all tasks
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
});

// Add a task (Fix for "Add failed" error)
app.post('/api/tasks', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: "Title required" });

    const newTask = new Task({ title });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: "Add failed" });
  }
});

// Delete a task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});

// 3. SERVER START
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));