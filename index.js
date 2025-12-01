require ("dotenv").config()
const express = require('express')
// const cors = require("cors")
const connectDB = require("./config/db")
const cors = require("cors");
const app = express()
const authRoutes = require("./routes/auth")
const {protect} = require("./middleware/authMidddleware")
const bookingRoutes = require("./routes/booking")


const PORT = process.env.PORT || 5000
connectDB(process.env.MONGO_URI)

app.use(cors());
app.use(express.json())
app.use("/api/bookings", bookingRoutes);
app.get("/api/auth/me", protect, (req, res)=>{
    res.json({user: req.user})
})
app.use("/api/auth", authRoutes)

app.get("/", (req, res)=>{
    res.send("server is running...")
})

app.listen(PORT, () => {
    console.log(`Server listening at http://localhost:${PORT}`)
    }
)
