const express = require("express");
const app = express();
const connectionDb = require("./config/database");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/request");
const userRouter = require("./routes/user");
const cors = require('cors')


app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "https://socail-media-frontend-nine.vercel.app/",
  credentials: true
}));


app.use("/", authRouter);

app.use("/", profileRouter);

app.use("/", requestRouter);

app.use("/", userRouter);





connectionDb()

.then(()=>{
  console.log("Database Connected Successfully")
}).catch((err)=>{
  console.log("Error to Connect",err)
})

app.listen(3000, () => {
  console.log("Server is Successfully Listen to Port 3000");
});


module.exports = app;

