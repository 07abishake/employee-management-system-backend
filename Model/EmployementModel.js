const mongoose = require('mongoose')

const EmployementSchema = mongoose.Schema({
    employeeId: {
        type: String,
        required: true
    },
    name:{
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    department:{
        type: String,
        required: true
    },
    designation: {
        type: String,
        required: true
    },
    salary: {
        type: Number,
        required: true
    },
    joiningDate: {
        type: Date,
        required: true
    }
})
module.exports = mongoose.model('Employement', EmployementSchema)