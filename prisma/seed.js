const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
    await prisma.kelas.deleteMany();
    await prisma.mahasiswa.deleteMany();
    await prisma.mataKuliah.deleteMany();
    const mk1 = await prisma.mataKuliah.create({
        data: {
            nama: 'Pemrograman Web',
            kode: 'IF101',
            namaDosen: 'Budi Santoso',
            imageUrl: 'https://example.com/web.jpg'
        }
    });

    const mk2 = await prisma.mataKuliah.create({
        data: {
            nama: 'Basis Data',
            kode: 'IF102',
            namaDosen: 'Andi Wijaya',
            imageUrl: 'https://example.com/database.jpg'
        }
    });
    const m1 = await prisma.mahasiswa.create({
        data: {
            nama: 'William',
            nim: '2301001'
        }
    });
    const m2 = await prisma.mahasiswa.create({
        data: {
            nama: 'Budi',
            nim: '2301002'
        }
    });
    const m3 = await prisma.mahasiswa.create({
        data: {
            nama: 'Andi',
            nim: '2301003'
        }
    });
    const m4 = await prisma.mahasiswa.create({
        data: {
            nama: 'Citra',
            nim: '2301004'
        }
    });
    const m5 = await prisma.mahasiswa.create({
        data: {
            nama: 'Doni',
            nim: '2301005'
        }
    });
    await prisma.kelas.createMany({
        data: [
            {
                matakuliah_id: mk1.id,
                mahasiswa_id: m1.id,
                tanggalKelas: new Date('2026-12-07'),
                jamKelas: '08:00'
            },
            {
                matakuliah_id: mk1.id,
                mahasiswa_id: m2.id,
                tanggalKelas: new Date('2026-12-07'),
                jamKelas: '08:00'
            },
            {
                matakuliah_id: mk1.id,
                mahasiswa_id: m5.id,
                tanggalKelas: new Date('2026-12-07'),
                jamKelas: '08:00'
            },
            {
                matakuliah_id: mk2.id,
                mahasiswa_id: m3.id,
                tanggalKelas: new Date('2026-12-08'),
                jamKelas: '10:00'
            },
            {
                matakuliah_id: mk2.id,
                mahasiswa_id: m4.id,
                tanggalKelas: new Date('2026-12-08'),
                jamKelas: '10:00'
            },
            {
                matakuliah_id: mk2.id,
                mahasiswa_id: m5.id,
                tanggalKelas: new Date('2026-12-08'),
                jamKelas: '10:00'
            }
        ]
    });
    console.log('Dummy data berhasil ditambahkan!');
}
main()
    .catch((error) => {
        console.error(error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
