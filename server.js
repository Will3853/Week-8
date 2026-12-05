const express = require('express');
const cors = require('cors');
const prisma = require('./prisma');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/mahasiswa', async (req, res) => {
    try {
        const { nama, nim } = req.body;

        const mahasiswa = await prisma.mahasiswa.create({
            data: { nama, nim }
        });

        res.status(201).json(mahasiswa);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.get('/mahasiswa', async (req, res) => {
    try {
        const mahasiswa = await prisma.mahasiswa.findMany();

        res.json(mahasiswa);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.put('/mahasiswa/:id', async (req, res) => {
    try {
        const { nama, nim } = req.body;
        const mahasiswa = await prisma.mahasiswa.update({
            where: { id: Number(req.params.id) },
            data: { nama, nim }
        });

        res.json(mahasiswa);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.delete('/mahasiswa/:id', async (req, res) => {
    try {
        await prisma.mahasiswa.delete({
            where: { id: Number(req.params.id) }
        });

        res.json({
            message: 'Mahasiswa berhasil dihapus'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.post('/matakuliah', async (req, res) => {
    try {
        const { nama, kode, namaDosen, imageUrl } = req.body;

        const matakuliah = await prisma.mataKuliah.create({
            data: {
                nama,
                kode,
                namaDosen,
                imageUrl
            }
        });
        res.status(201).json(matakuliah);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.get('/matakuliah', async (req, res) => {
    try {
        const matakuliah = await prisma.mataKuliah.findMany({
            include: {
                kelas: {
                    include: {
                        mahasiswa: true
                    }
                }
            }
        });

        const result = matakuliah.map((mk) => {
            const mahasiswaUnik = [
                ...new Map(
                    mk.kelas.map((kelas) => [
                        kelas.mahasiswa.id,
                        kelas.mahasiswa
                    ])
                ).values()
            ];

            return {
                id: mk.id,
                nama: mk.nama,
                kode: mk.kode,
                namaDosen: mk.namaDosen,
                imageUrl: mk.imageUrl,
                mahasiswa: mahasiswaUnik
            };
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/matakuliah/:id/jadwal', async (req, res) => {
    try {
        const kelas = await prisma.kelas.findMany({
            where: {
                matakuliah_id: Number(req.params.id)
            },
            include: {
                mahasiswa: true
            },
            orderBy: {
                tanggalKelas: 'asc'
            }
        });

        res.json(kelas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Update MataKuliah
app.put('/matakuliah/:id', async (req, res) => {
    try {
        const { nama, kode, namaDosen, imageUrl } = req.body;

        const matakuliah = await prisma.mataKuliah.update({
            where: { id: Number(req.params.id) },
            data: {
                nama,
                kode,
                namaDosen,
                imageUrl
            }
        });

        res.json(matakuliah);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.delete('/matakuliah/:id', async (req, res) => {
    try {
        await prisma.mataKuliah.delete({
            where: { id: Number(req.params.id) }
        });

        res.json({
            message: 'Mata Kuliah berhasil dihapus'
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.post('/matakuliah/:id/mahasiswa', async (req, res) => {
    try {
        const { mahasiswa_id, tanggalKelas, jamKelas } = req.body;

        const kelas = await prisma.kelas.create({
            data: {
                matakuliah_id: Number(req.params.id),
                mahasiswa_id: Number(mahasiswa_id),
                tanggalKelas: new Date(tanggalKelas),
                jamKelas
            },
            include: {
                mahasiswa: true,
                matakuliah: true
            }
        });

        res.status(201).json({
            message: 'Mahasiswa berhasil ditambahkan',
            data: kelas
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.listen(3000, () => {
    console.log('Server berjalan di http://localhost:3000');
});
