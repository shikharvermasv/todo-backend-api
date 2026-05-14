//import the model
const Todo = require("../models/Todo");

//define route handler (from the route u reached here)
//why we use async because we don't want our database to bloack the main thread
exports.deleteTodo = async(req , res) => {
    try{
        const {id} = req.params;
        await Todo.findByIdAndDelete(id);

        res.json(
            {
                success:true,
                message: "entry deleted successfully",
            }
        )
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