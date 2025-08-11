// index.js — File Metadata Microservice (FCC)
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Multer: зберігаємо у пам'яті — цього достатньо для метаданих
const upload = multer({ storage: multer.memoryStorage() });

// Головна сторінка
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API: прийом файлу
// Поле повинно називатись 'upfile'
app.post('/api/fileanalyse', upload.single('upfile'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  const { originalname, mimetype, size } = req.file;
  res.json({ name: originalname, type: mimetype, size });
});

// Додатково: простий пінг
app.get('/api/hello', (req, res) => res.json({ greeting: 'hello API' }));

app.listen(port, () => {
  console.log(`File Metadata Microservice running on port ${port}`);
});