const { Track } = require('../models');

const VALID_GENRES = ['Pop', 'Rock', 'Jazz'];
const TRACK_STATUS = {
    ACTIVE: 'active',
    DRAFT: 'draft'
};

exports.createTrack = async (req, res) => {
    const { title, artist, genre, duration } = req.body;

    if (!VALID_GENRES.includes(genre)) {
        return res.status(400).json({ 
            success: false, 
            message: "Genre tidak didukung" 
        });
    }

    if (duration <= 0) {
        return res.status(400).json({ 
            success: false, 
            message: "Durasi tidak masuk akal" 
        });
    }

    try {
        const track = await Track.create({
            title,
            artist,
            genre,
            duration,
            status: TRACK_STATUS.ACTIVE
        });
        
        return res.status(201).json({
            success: true,
            message: "Lagu berhasil ditambahkan",
            data: track
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Terjadi kesalahan saat menyimpan ke database"
        });
    }
};