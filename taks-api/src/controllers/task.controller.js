const {
    getTasks: fetchTasks,
    getTask: fetchTask,
    createTask: insertTask,
    updateTask: modifyTask,
    deleteTask: removeTask
} = require("../services/task.service");

const getTasks = async (req, res, next) => {
    try {
        const tasks = await fetchTasks();

        res.json({
            success: true,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

const getTask = async (req, res, next) => {
    try {
        const task = await fetchTask(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

const createTask = async (req, res, next) => {
    try {
        const task = await insertTask(req.body);

        res.status(201).json({
            success: true,
            message: "Task created",
            data: task
        });
    } catch (error) {
        next(error);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const task = await modifyTask(req.params.id, req.body);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.json({
            success: true,
            message: `Task ${req.params.id} updated`,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const task = await removeTask(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.json({
            success: true,
            message: `Task ${req.params.id} deleted`
        });
    } catch (error) {
        next(error);
    }
};


module.exports = {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
};