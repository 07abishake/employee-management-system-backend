const mongoose = require('mongoose')

const LeaveSchema = mongoose.Schema({
     employeeId: {
        type: String,
        required: true
    },
    leaveType: {
        type: String,
        required: true
    },
    startDate: {
        type: Date,
        required: true
    },
    endDate: {
        type: Date,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
   status: {
 type: String,
 default: "Pending"
}
})

module.exports = mongoose.model('Leave', LeaveSchema)