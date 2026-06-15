const express = require('express')
const router = express.Router()
const Task = require('../Controller/TaskController')
const Auth = require('../Auth/Auth')
const role = require('../Auth/Role')

// Create task (Admin & Employee can create)
router.post("/", Auth, role("Employee", "Admin"), Task.createTask)

// Get all tasks (Filtered by role)
router.get("/", Auth, Task.getTasks)

// Get users for dropdown
router.get('/getUser', Auth, Task.getName)

// Get single task
router.get("/:id", Auth, Task.getTask)

// Update task (Admin can update anything, Employee can update status only)
router.put("/:id", Auth, Task.updateTask)

// Delete task (Admin only)
router.delete("/:id", Auth, role("Admin"), Task.deleteTask)

module.exports = router