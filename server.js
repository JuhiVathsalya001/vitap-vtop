const express = require("express");
const cors = require("cors");
const connectDB = require("./backend/config/db");

const app = express();

connectDB();


app.use(cors());
app.use(express.json());

app.use(express.static(__dirname + "/backend/views/public"));


const auth = require("./backend/middleware/auth");


app.use("/api/auth", require("./backend/routes/route"));

app.use("/uploads", express.static("uploads"));


app.get("/api/protected", auth, (req, res) => {
  res.json({
    message: "Protected data",
    user: req.user
  });
});


app.set("view engine", "ejs");
app.set("views", __dirname + "/backend/views");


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
  console.log("Server running on http://localhost:3000 ");
});