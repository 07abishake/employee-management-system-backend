const express = require('express')
const Task = require('../Model/Tasks')
const jwt = require('jsonwebtoken')
const User = require('../Model/UserModel')

exports.getName = async (req,res)=>{
    try{
        const GetUserName = await User.find().select("name")
        if(!GetUserName){
            return res.status(400).json({message: "No user found"})
        }
        res.status(200).json({message: GetUserName})
    }
    catch(err){
        res.status(500).json({message: err.message})
    }
}

exports.createTask = async (req, res) => {
    try{
        const {...TaskData} = req.body
        const task = new Task({...TaskData})
        if(!task){
            return res.status(400).json({message: "Task not created"})
        }
        await task.save()
        res.status(200).json({message: "Task created successfully", task})
    }catch(err){
        console.log(err)
        res.status(500).json({message: err.message})
    }
}

exports.getTasks = async (req, res) => {
  try {
    let tasks;

    if (req.user.role === "Admin") {
      tasks = await Task.find();
    } else {
      // Filter by assignedTo using name or email
      tasks = await Task.find({
        $or: [
          { assignedTo: req.user.name },
          { assignedTo: req.user.email },
          { assignedTo: req.user.id }
        ]
      });
    }

    res.status(200).json({
      task: tasks,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

exports.deleteTask = async (req, res) => {
    try{
        const task = await Task.findByIdAndDelete(req.params.id)
        if(!task){
            return res.status(404).json({message: "No task found"})
        }
        res.status(200).json({message: "Task deleted successfully", task})
    }catch(err){
        console.log(err)
        res.status(500).json({message: err.message})
    }
}

exports.updateTask = async (req, res) => {
    try{
        const {...TaskData} = req.body
        const task = await Task.findByIdAndUpdate(req.params.id, {...TaskData}, {new: true})
        if(!task){
            return res.status(404).json({message: "No task found"})
        }
        res.status(200).json({message: "Task updated successfully", task})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: err.message})
    }
}

exports.getTask = async (req, res) => {
    try{
        const task = await Task.findById(req.params.id)
        if(!task){
            return res.status(404).json({message: "No task found"})
        }
        res.status(200).json({message: "Task found successfully", task})
    }catch(err){
        console.log(err)
        res.status(500).json({message: err.message})
    }
}