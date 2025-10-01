const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Servir los archivos estáticos (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "public"))); // sirve archivos estáticos

// Conexión MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // 👈 pon tu usuario de MySQL
  password: "",      // 👈 pon tu contraseña de MySQL
  database: "sistema_login"
});

db.connect(err => {
  if (err) {
    console.error("Error conectando a MySQL:", err);
  } else {
    console.log("Conectado a MySQL ✅");
  }
});

// Ruta para registrar usuario
app.post("/api/register", (req, res) => {
  const { username, password } = req.body;

  const sql = "INSERT INTO users (username, password) VALUES (?, ?)";
  db.query(sql, [username, password], (err, result) => {
    if (err) {
      console.error(err);
      res.status(500).json({ success: false, message: "Error al registrar" });
    } else {
      res.json({ success: true, message: "Usuario registrado correctamente" });
    }
  });
});

// Ruta para login
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username = ? AND password = ?";
  db.query(sql, [username, password], (err, results) => {
    if (err) {
      res.status(500).json({ success: false, message: "Error en la consulta" });
    } else if (results.length > 0) {
      res.json({ success: true, message: "Login exitoso" });
    } else {
      res.json({ success: false, message: "Usuario o contraseña incorrectos" });
    }
  });
});

// Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
