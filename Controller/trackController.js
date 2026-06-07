const { Track } = require('../models'); // Pastikan koneksi ke model Sequelize MySQL

exports.createTrack = async (req, res) => {
    // Code Smell: If bersarang (Deep Nesting) dan Magic Strings
    if (req.body.genre === 'Pop' || req.body.genre === 'Rock' || req.body.genre === 'Jazz') {
        if (req.body.duration > 0) {
            try {
                const track = await Track.create({
                    title: req.body.title,
                    artist: req.body.artist,
                    genre: req.body.genre,
                    duration: req.body.duration,
                    status: 'active' // Code Smell: Status di-hardcode
                });
                // Code Smell: Format respons asal-asalan
                res.status(200).send("Berhasil simpan lagu dengan ID: " + track.id);
            } catch (err) {
                res.status(500).send("Gagal menyimpan ke database");
            }
        } else {
            res.status(400).send("Durasi tidak masuk akal");
        }
    } else {
        res.status(400).send("Genre tidak didukung");
    }
};