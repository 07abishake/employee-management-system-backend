const express = require('express')

const router = express.Router()

const Leave = require('../Controller/LeaveController')
const Auth = require('../Auth/Auth')
router.post('/',Auth,Leave.createLeave)
router.get('/',Auth,Leave.getLeave)
router.get('/:id',Auth,Leave.getLeave)
router.put('/:id',Auth,Leave.updateLeave)
router.delete('/:id',Auth,Leave.deleteLeave)

module.exports = router