

const express = require("express");
const cors = require("cors");
const connectDB = require("./backend/config/db");

const app = express();

// 🔗 connect DB
connectDB();

// 🔧 middleware
app.use(cors());
app.use(express.json());

// 📁 static files (CSS, JS)
app.use(express.static(__dirname + "/backend/views/public"));

// 🔐 auth middleware
const auth = require("./backend/middleware/auth");

// 📦 routes
app.use("/api/auth", require("./backend/routes/route"));

// ✅ protected test route (ONLY ONE)
app.get("/api/protected", auth, (req, res) => {
  res.json({
    message: "Protected data",
    user: req.user
  });
});

// 🎨 EJS setup
app.set("view engine", "ejs");
app.set("views", __dirname + "/backend/views");

// 🌐 pages
app.get("/", (req, res) => {
  res.render("index");
});

app.get("/login", (req, res) => {
  res.render("login");
});

app.get("/register", (req, res) => {
  res.render("register");
});

app.get("/main", (req, res) => {
  res.render("main");
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000 🚀");
});