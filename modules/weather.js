const express = require('express');
const router = express.Router();


const { users, weather, getNextID, saveWeather } = require('../utils/store');


router.get('/', (req, res) => {
    res.send(weather);
});

/*
router.get('/user/:uid', (req, res) => {
    let userId = req.params.uid
    let idx = users.findIndex(user => user.id == userId)

    if (idx == -1) {
        res.status(400).send({msg:"Nincs ilyen felhasználó!"})
    }

    res.send(weather.filter(weatherSingle => weatherSingle.uId == userId))
})
*/

router.post('/', (req, res) => {
    let data = req.body
    data.id = getNextID(weather)
    weather.push(data)
    saveWeather(weather)
    res.send({msg:"Sikeres adatrögzítés"})
})



module.exports = router;