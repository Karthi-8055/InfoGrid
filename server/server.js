const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const announcementRoute = require("./routes/announcementRoute");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Serve uploaded files */
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

/* Routes */
app.use("/announcement", announcementRoute);

/* Database Connection */
const connectDB = require("./config/db");
connectDB();

/* Auth Routes */
const authRoutes = require("./routes/authRoutes");
app.use("/auth", authRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("InfoGrid Backend Running");
});

const sendEmail = require("./utils/sendEmail");

// sendEmail(
//     "vvce23cse0280@vvce.ac.in",
//     "Test Email",
//     "This is a test email from InfoGrid project."
// );

app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});