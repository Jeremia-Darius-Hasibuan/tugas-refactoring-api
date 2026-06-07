const { Track } = require('../models');

const VALID_GENRES = ['Pop', 'Rock', 'Jazz'];
const TRACK_STATUS = {
    ACTIVE: 'active',
    DRAFT: 'draft'
};

exports.createTrack = async (req, res) => {
    if (VALID_GENRES.includes(req.body.genre)) {
        if (req.body.duration > 0) {
            try {
                const track = await Track.create({
                    title: req.body.title,
                    artist: req.body.artist,
                    genre: req.body.genre,
                    duration: req.body.duration,
                    status: TRACK_STATUS.ACTIVE 
                });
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