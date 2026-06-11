const express = require('express')
const Addendence = require('../Model/AttendanceModele')
const jwt = require('jsonwebtoken')


exports.AddAttendence = async (req, res) => {
try{
    const {...AddendenceData} = req.body
    const addAttendence = new Addendence({...AddendenceData})
    await addAttendence.save()
    res.status(200).json({message: 'Attendence Added Successfully'})
}
catch(err){
    res.status(400).json({message: err.message})
}
    
}

exports.GetAttendence = async (req, res) => {
    try{
      
        const getAttendence = await Addendence.findById(req.params.id);
        if(!getAttendence){
            res.status(400).json({message: 'Attendence Not Found'})
        }
        res.status(200).json({message: getAttendence})
    }
    catch(err){
        res.status(400).json({message: err.message})
    }}

exports.UpdateAttendence = async (req, res) => {
  try {
    const updateAttendence =
      await Addendence.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.status(200).json({
      message: "Attendance Updated",
      data: updateAttendence
    });

  } catch (err) {
    res.status(400).json({
      message: err.message
    });
  }
}

exports.DeleteAttendence = async (req, res) => {
    try{
        const {...DeleteAttendenceData} = req.body
        const deleteAttendence = await Addendence.findByIdAndDelete(req.params.id)
        if(!deleteAttendence){
        res.status(400).json({message: 'Attendence Not Found'})
        }
        res.status(200).json({message: 'Attendence Deleted Successfully'})
}
catch(err){
    res.status(400).json({message: err.message})
}}

exports.GetAttendenceS = async (req, res) => {
        try{
            const getAttendence = await Addendence.find()
            if(!getAttendence){
                res.status(400).json({message: 'Attendence Not Found'})
            }
            res.status(200).json({message: getAttendence})
        }
        catch(err){
            res.status(400).json({message: err.message})
        }
    
}