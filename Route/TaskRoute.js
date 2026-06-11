const express = require('express')

const router = express.Router()

const Task = require('../Controller/TaskController')
const Auth = require('../Auth/Auth')

router.post('/',Auth,Task.createTask)

router.put('/:id',Auth,Task.updateTask)

router.delete('/:id',Auth,Task.deleteTask)

router.get('/',Auth,Task.getTasks)

router.get('/:id',Auth,Task.getTask)
module.exports = router