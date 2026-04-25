require("dotenv").config();
const express = require('express');
const dbConnect = require('./config/db');
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
dbConnect();

const app = express();

//Middleware
app.use(express.json());


//Routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.get('/',(req, resp) =>{ 
  
  resp.send("this is new page")});


console.log("ENV CHECK: ", process.env.CONNECTION_STRING_LOCAL);
 


//Start the server
const PORT = process.env.PORT || 3200
app.listen(PORT, ()=>{
  console.log(`Server is running at the ${PORT}`);
});
