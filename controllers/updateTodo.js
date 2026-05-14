//import the model
const Todo = require("../models/Todo");

//define route handler (from the route u reached here)
//why we use async because we don't want our database to bloack the main thread
exports.updateTodo = async(req , res) => {
    try{
        const {id} = req.params;
        const{title,description} = req.body;

        const todos = await Todo.findByIdAndUpdate(
            {_id: id},
            {title,description, updatedAt: Date.now()},
        )

        res.status(200).json({
            success:true,
            data:todos,
            message: `update Successfully`,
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