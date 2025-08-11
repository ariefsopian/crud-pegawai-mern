const mongoose = require('mongoose');

const pegawaiSchema = new mongoose.Schema({
  nama: {
    type: String,
    required: true,
  },
  posisi: {
    type: String,
    required: true,
  },
  gaji: {
    type: Number,
    required: true,
  },
});

module.exports = mongoose.model('Pegawai', pegawaiSchema);