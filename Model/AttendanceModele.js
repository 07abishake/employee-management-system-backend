const mongoose = require('mongoose')

const AttendanceSchema = mongoose.Schema({
    employeeId: {
        type: String,
        required: true
    },
    checkIn: {
        type: Date,
        required: true
    },
    checkOut: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    }
},{timestramp: true})

module.exports = mongoose.model('Attendance', AttendanceSchema)