require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Koneksi ke MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', (error) => console.error(error));
db.once('open', () => console.log('Terkoneksi ke Database MongoDB'));

// Middleware
app.use(express.json());
app.use(cors());

// Gunakan rute pegawai
const pegawaiRouter = require('./routes/pegawai');
app.use('/api/pegawai', pegawaiRouter);

app.listen(PORT, () => console.log(`Server berjalan di port ${PORT}`));