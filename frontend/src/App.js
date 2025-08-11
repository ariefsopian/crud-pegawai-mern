import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Table, Button, Form, Row, Col } from 'react-bootstrap';

const App = () => {
  const [pegawai, setPegawai] = useState([]);
  const [formData, setFormData] = useState({
    nama: '',
    posisi: '',
    gaji: '',
  });
  const [editingId, setEditingId] = useState(null);

  // Ambil semua data pegawai
  const fetchPegawai = async () => {
    const res = await axios.get('http://localhost:5000/api/pegawai');
    setPegawai(res.data);
  };

  useEffect(() => {
    fetchPegawai();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Update pegawai
      await axios.put(`http://localhost:5000/api/pegawai/${editingId}`, formData);
    } else {
      // Tambah pegawai baru
      await axios.post('http://localhost:5000/api/pegawai', formData);
    }
    setFormData({ nama: '', posisi: '', gaji: '' });
    setEditingId(null);
    fetchPegawai(); // Refresh data
  };

  const handleEdit = (pegawaiData) => {
    setFormData(pegawaiData);
    setEditingId(pegawaiData._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/pegawai/${id}`);
    fetchPegawai(); // Refresh data
  };

  return (
    <Container className="mt-5">
      <h1 className="text-center mb-4">Aplikasi CRUD Data Pegawai</h1>

      <div className="p-4 mb-4 border rounded">
        <h2 className="mb-3">{editingId ? 'Edit Pegawai' : 'Tambah Pegawai'}</h2>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={4} className="mb-3">
              <Form.Control
                type="text"
                name="nama"
                value={formData.nama}
                onChange={handleChange}
                placeholder="Nama"
                required
              />
            </Col>
            <Col md={4} className="mb-3">
              <Form.Control
                type="text"
                name="posisi"
                value={formData.posisi}
                onChange={handleChange}
                placeholder="Posisi"
                required
              />
            </Col>
            <Col md={4} className="mb-3">
              <Form.Control
                type="number"
                name="gaji"
                value={formData.gaji}
                onChange={handleChange}
                placeholder="Gaji"
                required
              />
            </Col>
          </Row>
          <div className="text-end">
            <Button variant="primary" type="submit">
              {editingId ? 'Update Pegawai' : 'Tambah Pegawai'}
            </Button>
          </div>
        </Form>
      </div>

      <div className="p-4 border rounded">
        <h2 className="mb-3">Daftar Pegawai</h2>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Posisi</th>
              <th>Gaji</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {pegawai.map((p) => (
              <tr key={p._id}>
                <td>{p.nama}</td>
                <td>{p.posisi}</td>
                <td>{p.gaji}</td>
                <td>
                  <Button variant="warning" onClick={() => handleEdit(p)} className="me-2">
                    Edit
                  </Button>
                  <Button variant="danger" onClick={() => handleDelete(p._id)}>
                    Hapus
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>
    </Container>
  );
};

export default App;