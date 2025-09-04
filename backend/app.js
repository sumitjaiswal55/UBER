const dotenv = require("dotenv")
dotenv.config();
const cors = require("cors");
const express  = require("express");
const app = express();
const connectDB = require("./db/db");
connectDB();
const userRoute = require("./routes/userRoute")
const cookieParser = require("cookie-parser")

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());

app.get("/", (req, res)=>{
    res.send("Hello World");
});

app.use("/user", userRoute);


module.exports=app;