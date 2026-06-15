const express = require('express')
const jwt = require('jsonwebtoken')
const Employee = require('../Model/EmployementModel')
const User = require('../Model/UserModel')



exports.getUserInfo = async (req,res)=>{
    try{
const UserInfo = await User.find().select("name email role")
if(!UserInfo){
    res.status(400).json({message: "User info not found"})
}
res.status(200).json({UserInfo})
    }catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }
}
exports.createEmployee = async (req,res)=>{
    try{
        const {...EmployeeData} = req.body
     
const employee = new Employee({...EmployeeData})
if(!employee){
    res.status(400).json({
        message: "Employee not created"
    })
}
   await employee .save()
res.status(200).json({
    message: "Employee created",
    data: employee
})
    }catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
    }
}

exports.UpdateEmployee = async (req,res)=>{
    try{
        const {...EmployeeData} = req.body
const employee = await Employee.findByIdAndUpdate(req.params.id,{...EmployeeData})
if(!employee){
    res.status(400).json({
        message: "Employee not updated"
    })
}
res.status(200).json({
    message: "Employee updated",
    data: employee
})
    }catch(err){
        console.log(err)
        res.status(500).json({
            message: err.message
        })
}}

exports.deleteEmployee = async (req,res)=>{
    try{
        const employee = await Employee.findByIdAndDelete(req.params.id)
        if(!employee){
            res.status(400).json({
                message: "Employee not deleted"
            })
        }
        res.status(200).json({
            message: "Employee deleted",
            data: employee
        })
    }catch(err){
        console.log(err)
}
}
exports.getEmployee = async (req,res)=>{
    try{
        const employee = await Employee.findById(req.params.id)
        if(!employee){
            res.status(400).json({
                message: "Employee not found"
            })
        }
        res.status(200).json({
            message: "Employee found",
            data: employee
        })
    }catch(err){
        console.log(err)
}}

exports.getEmployees = async (req,res)=>{
    try{
        const employees = await Employee.find()
        if(!employees){
            res.status(400).json({
                message: "Employees not found"
            })
        }
        res.status(200).json({
            message: "Employees found",
            data: employees
        })
    }catch(err){
        console.log(err)
}
}