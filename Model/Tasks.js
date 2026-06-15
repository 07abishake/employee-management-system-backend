const mongoose = require('mongoose');

const TaskSchema = mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  status: {
    type: String,
    default: "Pending"
  },

  priority: {
    type: String,
    default: "Medium"
  },

  assignedTo: {
    type: String,
    required: true
  },

  assignedBy: {
    type: String,
    required: true
  }

}, {timestamps: true});

module.exports = mongoose.model('Task', TaskSchema);