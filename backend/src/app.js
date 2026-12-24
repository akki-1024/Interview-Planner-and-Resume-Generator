// app file two uses - server instance creation and middleware + route management
const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

/** require all the routes here */
const authRouter = require("./routes/auth.route");
const interviewRouter = require("./routes/interview.route");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.ALLOWED_ORIGIN,
    credentials: true // we have to handle the data from cookies through client
}));

/** using all the routes here */
app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;