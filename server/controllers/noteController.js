const Note = require('../models/Note');
const mongoose = require('mongoose');

// Dummy user ID for testing (when no authentication)
const DUMMY_USER_ID = new mongoose.Types.ObjectId('68c7a96e6657ebba40aa42e1');

// @desc    Get all notes for a user
// @route   GET /api/notes
// @access  Private
const getNotes = async (req, res) => {
  try {
    const { tag, search, sort = '-createdAt' } = req.query;
    const userId = req.user?._id || DUMMY_USER_ID; // Use dummy user ID for testing

    // Build query
    let query = { userId };

    // Filter by tag
    if (tag) {
      query.tags = { $in: [tag] };
    }

    // Search in title and content
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ];
    }

    // Execute query
    const notes = await Note.find(query)
      .sort(sort)
      .select('-__v');

    res.json({
      success: true,
      count: notes.length,
      data: notes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching notes',
      error: error.message
    });
  }
};

// @desc    Get single note
// @route   GET /api/notes/:id
// @access  Private
const getNote = async (req, res) => {
  try {
    const userId = req.user?._id || DUMMY_USER_ID;
    const note = await Note.findOne({
      _id: req.params.id,
      userId
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      data: note
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching note',
      error: error.message
    });
  }
};

// @desc    Create new note
// @route   POST /api/notes
// @access  Private
const createNote = async (req, res) => {
  try {
    const { title, content, tags, color, isPinned } = req.body;

    const note = await Note.create({
      userId: req.user?._id || DUMMY_USER_ID,
      title,
      content,
      tags: tags || [],
      color: color || '#ffffff',
      isPinned: isPinned || false
    });

    res.status(201).json({
      success: true,
      message: 'Note created successfully',
      data: note
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating note',
      error: error.message
    });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private
const updateNote = async (req, res) => {
  try {
    const { title, content, tags, color, isPinned } = req.body;
    const userId = req.user?._id || DUMMY_USER_ID;

    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, userId },
      { title, content, tags, color, isPinned },
      { new: true, runValidators: true }
    );

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      message: 'Note updated successfully',
      data: note
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating note',
      error: error.message
    });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const userId = req.user?._id || DUMMY_USER_ID;
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      userId
    });

    if (!note) {
      return res.status(404).json({
        success: false,
        message: 'Note not found'
      });
    }

    res.json({
      success: true,
      message: 'Note deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting note',
      error: error.message
    });
  }
};

// @desc    Get all tags for a user
// @route   GET /api/notes/tags
// @access  Private
const getTags = async (req, res) => {
  try {
    const userId = req.user?._id || DUMMY_USER_ID; // Use dummy user ID for testing
    const tags = await Note.distinct('tags', { userId });
    
    res.json({
      success: true,
      data: tags
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching tags',
      error: error.message
    });
  }
};

// @desc    Get notes statistics
// @route   GET /api/notes/stats
// @access  Private
const getStats = async (req, res) => {
  try {
    const userId = req.user?._id || DUMMY_USER_ID; // Use dummy user ID for testing
    
    const totalNotes = await Note.countDocuments({ userId });
    const pinnedNotes = await Note.countDocuments({ userId, isPinned: true });
    const totalTags = await Note.distinct('tags', { userId }).then(tags => tags.length);
    
    // Get notes created in the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentNotes = await Note.countDocuments({
      userId,
      createdAt: { $gte: thirtyDaysAgo }
    });

    res.json({
      success: true,
      data: {
        totalNotes,
        pinnedNotes,
        totalTags,
        recentNotes
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
      error: error.message
    });
  }
};

module.exports = {
  getNotes,
  getNote,
  createNote,
  updateNote,
  deleteNote,
  getTags,
  getStats
};
