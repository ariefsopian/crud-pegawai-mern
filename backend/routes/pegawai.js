const express = require('express');
const router = express.Router();
const Pegawai = require('../models/Pegawai');

// GET all pegawai
router.get('/', async (req, res) => {
  try {
    const pegawai = await Pegawai.find();
    res.json(pegawai);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new pegawai
router.post('/', async (req, res) => {
  const pegawai = new Pegawai({
    nama: req.body.nama,
    posisi: req.body.posisi,
    gaji: req.body.gaji,
  });
  try {
    const newPegawai = await pegawai.save();
    res.status(201).json(newPegawai);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT (Update) a pegawai
router.put('/:id', async (req, res) => {
  try {
    const updatedPegawai = await Pegawai.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedPegawai);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a pegawai
router.delete('/:id', async (req, res) => {
  try {
    await Pegawai.findByIdAndDelete(req.params.id);
    res.json({ message: 'Pegawai berhasil dihapus' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;