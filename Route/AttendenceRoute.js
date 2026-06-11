const express = require('express')

const router = express.Router()

const Attendence = require('../Controller/AttendenceController')

const Auth = require('../Auth/Auth')

router.post('/',Auth, Attendence.AddAttendence)

router.get('/',Auth, Attendence.GetAttendenceS)

router.get('/:id',Auth, Attendence.GetAttendence)

router.put('/:id',Auth, Attendence.UpdateAttendence)

router.delete('/:id',Auth, Attendence.DeleteAttendence)
module.exports = router