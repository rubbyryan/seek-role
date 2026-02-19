const express = require("express");
const { Pool } = require("pg");
const axios = require("axios");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.post("/register", async (req, res) => {
  const { role, name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  const result = await pool.query(
    "INSERT INTO users(role,name,email,password) VALUES($1,$2,$3,$4) RETURNING *",
    [role, name, email, hashed]
  );

  res.json(result.rows[0]);
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const result = await pool.query("SELECT * FROM users WHERE email=$1", [email]);

  if (!result.rows.length) return res.status(401).send("Invalid");

  const user = result.rows[0];
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).send("Invalid");

  const token = jwt.sign({ id: user.id, role: user.role }, "secret", {
    expiresIn: "1d",
  });

  res.json({ token });
});

app.post("/match", async (req, res) => {
  const { job, profile } = req.body;

  const response = await axios.post("http://matching:8000/match", {
    job,
    profile,
  });

  res.json(response.data);
});

app.listen(5000, () => console.log("API running on 5000"));

const { Server } = require("socket.io");
const http = require("http");

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("User connected");

  socket.on("notify", (data) => {
    io.emit("notification", data);
  });
});

server.listen(5000);

