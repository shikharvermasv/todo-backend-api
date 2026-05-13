// require is use to import
const express = require("express");
const app = express();

//load config from env file
const PORT = process.env.PORT || 4000;

//middleware parser
app.use(express.json());

//import routes for todo
const todoRoutes = require("./routes/todos");

//mount the todo api calls
app.use("/api/v1", todoRoutes);


app.listen(PORT, () =>{
    console.log(`server started successfully at ${PORT}`);
})

const dbConnect = require("./config/database");
dbConnect();

app.get("/", (req,res) => {
    res.send(`<h1>this is your first page</h1>`);
})
