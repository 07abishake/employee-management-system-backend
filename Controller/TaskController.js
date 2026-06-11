const express = require('express')
const Task = require('../Model/Tasks')
const jwt = require('jsonwebtoken')

exports.createTask = async (req, res) => {
    try{
const {...TaskData} = req.body
const task = new Task({...TaskData})
if(!task){
    res.status(400).json({message: "Task not created"})
}
await task.save()
res.status(200).json({message: "Task created successfully", task})
    }catch(err){
        console.log(err)
        res.status(500).json({message: err.message})
    }
}

exports.getTasks= async (req, res) => {
    try{
        const task = await Task.find()
        if(!task){
            res.status(404).json({message: "No task found"})
        }
        res.status(200).json({message: "Task fetched successfully", task})
    }catch(err){
        console.log(err)
        res.status(500).json({message: err.message})
    }
}
exports.deleteTask = async (req, res) => {
    try{
        const task = await Task.findByIdAndDelete(req.params.id)
        if(!task){
            res.status(404).json({message: "No task found"})
        }
        res.status(200).json({message: "Task deleted successfully", task})
    }catch(err){
        console.log(err)
}}

exports.updateTask = async (req, res) => {
    try{
        const {...TaskData} = req.body
        const task = await Task.findByIdAndUpdate(req.params.id, {...TaskData}, {new: true})
        if(!task){
            res.status(404).json({message: "No task found"})
        }
        res.status(200).json({message: "Task updated successfully", task})
}
catch(err){
    console.log(err)
    res.status(500).json({message: err.message})
}}



exports.getTask = async (req, res) => {
    try{
        const task = await Task.findById(req.params.id)
        if(!task){
            res.status(404).json({message: "No task found"})
    }
    res.status(200).json({message: "Task found successfully", task})
}catch(err){
    console.log(err)
    res.status(500).json({message: err.message})
}}