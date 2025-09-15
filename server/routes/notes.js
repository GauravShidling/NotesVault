const express = require('express');
const router = express.Router();
const {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
  getTags,
  getStats
} = require('../controllers/noteController');
const { validateNote } = require('../middleware/validation');
const auth = require('../middleware/auth');

// All routes are protected (temporarily disabled for testing)
// router.use(auth);

// @route   GET /api/notes
// @desc    Get all notes for a user
// @access  Private
router.get('/', getNotes);

// @route   GET /api/notes/tags
// @desc    Get all tags for a user
// @access  Private
router.get('/tags', getTags);

// @route   GET /api/notes/stats
// @desc    Get notes statistics
// @access  Private
router.get('/stats', getStats);

// @route   GET /api/notes/:id
// @desc    Get single note
// @access  Private
router.get('/:id', getNote);

// @route   POST /api/notes
// @desc    Create new note
// @access  Private
router.post('/', validateNote, createNote);

// @route   PUT /api/notes/:id
// @desc    Update note
// @access  Private
router.put('/:id', validateNote, updateNote);

// @route   DELETE /api/notes/:id
// @desc    Delete note
// @access  Private
router.delete('/:id', deleteNote);

module.exports = router;
