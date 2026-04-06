const express = require("express")
const app = express()
const cookieParser = require("cookie-parser")
const cors = require("cors");
require("dotenv").config()

const connectToDB = require("./src/config/database")
connectToDB();

const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: true, // reflect request origin, allowing all origins
  credentials: true
}));

app.use(express.json())
app.use(cookieParser())

app.get("/", (req, res) => {
  res.send("JobPilot API is running 🚀");
});

/* routes */
const authRouter = require("./src/routes/auth.routes")
const interviewRouter = require("./src/routes/interview.routes")

app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})