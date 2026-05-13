//import the model
const Todo = require("../models/Todo");

//define route handler (from the route u reached here)
//why we use async because we don't want our database to bloack the main thread
exports.createTodo = async(req , res) => {
    try{
        //exctract the title and desc from the request body
        const {title,description} = req.body;

        const response = await Todo.create({title,description});

        res.status(200).json(
            {
                success:true,
                data:response,
                message: "entry created successfully"
            }
        );
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json(
            {
                success: false,
                data: "internal server error",
                message: err.message,
            }
        )
    }
}