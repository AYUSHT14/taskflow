const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/role');

const populate = (q) => q.populate('owner', 'name email').populate('members', 'name email role');

// GET /api/projects
router.get('/', protect, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { members: req.user._id };
    const projects = await populate(Project.find(filter).sort({ createdAt: -1 }));
    // attach task counts
    const result = await Promise.all(projects.map(async (p) => {
      const total = await Task.countDocuments({ project: p._id });
      const done  = await Task.countDocuments({ project: p._id, status: 'done' });
      return { ...p.toObject(), taskCount: total, doneCount: done };
    }));
    res.json(result);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// POST /api/projects
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, description, color } = req.body;
    if (!name) return res.status(400).json({ message: 'Project name is required' });
    const project = await Project.create({ name, description, color: color || '#7c3aed', owner: req.user._id, members: [req.user._id] });
    res.status(201).json(await populate(Project.findById(project._id)));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// GET /api/projects/:id
router.get('/:id', protect, async (req, res) => {
  try {
    const project = await populate(Project.findById(req.params.id));
    if (!project) return res.status(404).json({ message: 'Project not found' });
    const isMember = project.members.some(m => m._id.toString() === req.user._id.toString());
    if (req.user.role !== 'admin' && !isMember) return res.status(403).json({ message: 'Access denied' });
    res.json(project);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// PUT /api/projects/:id
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { name, description, color } = req.body;
    const project = await populate(Project.findByIdAndUpdate(req.params.id, { name, description, color }, { new: true }));
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// DELETE /api/projects/:id
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    await Task.deleteMany({ project: req.params.id });
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project and its tasks deleted' });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// POST /api/projects/:id/members
router.post('/:id/members', protect, adminOnly, async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.members.map(m => m.toString()).includes(userId))
      return res.status(400).json({ message: 'User already a member' });
    project.members.push(userId);
    await project.save();
    res.json(await populate(Project.findById(project._id)));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

// DELETE /api/projects/:id/members/:userId
router.delete('/:id/members/:userId', protect, adminOnly, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    project.members = project.members.filter(m => m.toString() !== req.params.userId);
    await project.save();
    res.json(await populate(Project.findById(project._id)));
  } catch (e) { res.status(500).json({ message: e.message }); }
});

module.exports = router;
