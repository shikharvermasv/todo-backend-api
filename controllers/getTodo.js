//import the model
const Todo = require("../models/Todo");

//define route handler (from the route u reached here)
//why we use async because we don't want our database to bloack the main thread
exports.getTodo = async(req , res) => {
    try{
        const todos = await Todo.find({});

        res.status(200).json(
            {
                success:true,
                data:todos,
                message: "all item are fetched",
            }
        );
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json(
            {
                success: false,
                error: err.message,
                message: 'surver error',
            }
        );
    }

}

exports.getTodoById = async(req,res) => {
    try{
        const id = req.params.id;
        const todo = await Todo.findById({_id: id});

        if(!todo){
            return status(404).json({
                success: false,
                message: "No Data Found with this ID",
            })
        }

        res.status(200).json({
            success: true,
            data:todo,
            message: `Todo ${id} data successfully fetched`,
        })
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json(
            {
                success: false,
                error: err.message,
                message: 'surver error',
            }
        );
    }
}