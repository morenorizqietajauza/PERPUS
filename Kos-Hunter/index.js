// import module
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// init app
const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// =====================
// ROUTE TEST
// =====================
app.get('/', (req, res) => {
  res.send('API Kos Hunter berjalan 🚀');
});

// =====================
// ROUTE USER (Society & Owner)
// =====================
app.post('/register', (req, res) => {
  const { name, email, password, role } = req.body;

  res.json({
    message: 'Register berhasil',
    data: { name, email, role }
  });
});

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  res.json({
    message: 'Login berhasil',
    user: { email }
  });
});

// =====================
// ROUTE KOS
// =====================
app.get('/kos', (req, res) => {
  res.json({
    message: 'List data kos',
    data: []
  });
});

app.post('/kos', (req, res) => {
  const data = req.body;

  res.json({
    message: 'Kos berhasil ditambahkan',
    data
  });
});

// =====================
// ROUTE BOOKING
// =====================
app.post('/booking', (req, res) => {
  const data = req.body;

  res.json({
    message: 'Booking berhasil',
    data
  });
});

app.get('/booking', (req, res) => {
  res.json({
    message: 'List booking',
    data: []
  });
});

// =====================
// ROUTE COMMENT
// =====================
app.post('/comment', (req, res) => {
  const data = req.body;

  res.json({
    message: 'Komentar berhasil ditambahkan',
    data
  });
});

// =====================
// RUN SERVER
// =====================
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
}); 
