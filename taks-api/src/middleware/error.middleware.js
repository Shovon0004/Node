const errorMiddleware = (err, req, res, next) => {

    console.error(err);

    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid task id"
        });
    }

    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    res.status(500).json({
        success: false,
        message: "Something went wrong"
    });

};

module.exports = errorMiddleware;