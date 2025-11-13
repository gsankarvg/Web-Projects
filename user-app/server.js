const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Format date as DD-MM-YYYY
function formatDate(dateString) {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // months are 0-based
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
}

// Middleware
app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));


// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'govind123',
  database: 'userdb'
});

db.connect(err => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL');
});

// Handle form submission
app.post('/submit', (req, res) => {
  const { name, dob } = req.body;

  // Recalculate age on the backend
  const today = new Date();
  const birthDate = new Date(dob);

  let age = today.getFullYear() - birthDate.getFullYear();
  const month = today.getMonth() - birthDate.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (!name || !dob || age < 0 || age > 120) {
    return res.send("Invalid input! Please go back and correct the form.");
  }

  const sql = 'INSERT INTO users (name, age, dob) VALUES (?, ?, ?)';
  db.query(sql, [name, age, dob], err => {
    if (err) throw err;
    res.redirect('/users.html');
  });
});



// Send user data to frontend
app.get('/users-data', (req, res) => {
  db.query('SELECT * FROM users', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// Edit user
app.use(express.json());

app.post('/edit', (req, res) => {
  const { id, name, age, dob } = req.body;
  const sql = "UPDATE users SET name=?, age=?, dob=? WHERE id=?";
  db.query(sql, [name, age, dob, id], err => {
    if (err) throw err;
    res.sendStatus(200);
  });
});

// Delete user
app.post('/delete', (req, res) => {
  const { id } = req.body;
  const sql = "DELETE FROM users WHERE id=?";
  db.query(sql, [id], err => {
    if (err) throw err;
    res.sendStatus(200);
  });
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
