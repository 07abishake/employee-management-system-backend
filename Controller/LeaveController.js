const express = require('express')
const Leave = require('../Model/LeaveModel')

const jwt = require('jsonwebtoken')

exports.createLeave = async (req, res) => {
    try {
         const{...LeaveData} = req.body;
        const createLeave = new Leave(LeaveData);
        if(!createLeave){
            res.status(400).json({message: "Leave not created"})
        }
        await createLeave.save();
        res.status(200).json({message: "Leave created successfully"})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: "Leave not created"})
    }
}

exports.getLeaves = async (req, res) => {
    try {
        const leave = await Leave.find();
        if(!leave){
            res.status(400).json({message: "Leave not found"})
        }
        res.status(200).json({message: "Leave found successfully", data: leave})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: "Leave not found"})
}}

exports.updateLeave = async (req, res) => {
    try {
        const leave = await Leave.findByIdAndUpdate(req.params.id, req.body, {new: true});
        if(!leave){
            res.status(400).json({message: "Leave not updated"})
        }
        res.status(200).json({message: "Leave updated successfully", data: leave})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: "Leave not updated"})
    }
}

exports.deleteLeave = async (req, res) => {
    try {
        const leave = await Leave.findByIdAndDelete(req.params.id);
        if(!leave){
            res.status(400).json({message: "Leave not deleted"})
        }
        res.status(200).json({message: "Leave deleted successfully"})
    }
    catch(err){
        console.log(err)
}}
exports.getLeave = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id);
        if(!leave){
            res.status(400).json({message: "Leave not found"})
        }
        res.status(200).json({message: "Leave found successfully", data: leave})
    }
    catch(err){
        console.log(err)
        res.status(500).json({message: "Leave not found"})
}
}