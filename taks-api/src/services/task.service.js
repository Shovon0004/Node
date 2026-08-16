const Task = require("../models/task.model");

const getTasks = async () => {
    return Task.find().sort({ createdAt: -1 });
};

const getTask = async (id) => {
    return Task.findById(id);
};

const createTask = async (taskData) => {
    return Task.create(taskData);
};

const updateTask = async (id, taskData) => {
    return Task.findByIdAndUpdate(id, taskData, {
        new: true,
        runValidators: true
    });
};

const deleteTask = async (id) => {
    return Task.findByIdAndDelete(id);
};

module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};