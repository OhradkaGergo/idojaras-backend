// időjárás jön ide

// teszt
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Weather route működik');
});

module.exports = router;