const mongoose = require('mongoose');


const CourseSchema = new mongoose.Schema({
title: { type: String, required: true },
description: String,
startDate: Date,
duration: String,
teacher: String,
});


module.exports = mongoose.model('Course', CourseSchema);