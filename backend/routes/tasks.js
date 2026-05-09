const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/role');

const pop = (q) => q
  .populate('assignedTo', 'name email')
  .populate('createdBy', 'name email')
  .populate('project', 'name color');

// GET /api/tasks?projectId=&status=
router.get('/', protect, async (req, res) => {
  try {
    const { projectId, status } = req.query;
    const filter = {};
    if (projectId) filter.project = projectId;
    else if (req.user.role !== 'admin') filter.assignedTo = req.user._id;
    if (status) filter.status = status;
    const tasks = await pop(Task.find(filter).sort({ createdAt: -1 }));
    res.json(tasks);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// POST /api/tasks
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, description, project, assignedTo, priority, dueDate } = req.body;
    if (!title || !project) return res.status(400).json({ message: 'Title and project are required' });
    const task = await Task.create({ title, description, project, assignedTo: assignedTo || null, createdBy: req.user._id, priority: priority || 'medium', dueDate: dueDate || null });
    res.status(201).json(await pop(Task.findById(task._id)));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// GET /api/tasks/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const task = await pop(Task.findById(req.params.id));
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// PUT /api/tasks/:id
router.put('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const isAssignee = task.assignedTo?.toString() === req.user._id.toString();
    if (req.user.role !== 'admin' && !isAssignee) return res.status(403).json({ message: 'Access denied' });

    if (req.user.role === 'admin') {
      const { title, description, assignedTo, priority, dueDate, status } = req.body;
      Object.assign(task, { title, description, assignedTo: assignedTo || null, priority, dueDate, status });
    } else {
      task.status = req.body.status;
    }
    await task.save();
    res.json(await pop(Task.findById(task._id)));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// PATCH /api/tasks/:id/status
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    const isAssignee = task.assignedTo?.toString() === req.user._id.toString();
    if (req.user.role !== 'admin' && !isAssignee) return res.status(403).json({ message: 'Access denied' });
    task.status = req.body.status;
    await task.save();
    res.json(await pop(Task.findById(task._id)));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// DELETE /api/tasks/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
