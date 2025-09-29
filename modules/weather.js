const express = require('express')
const router = express.Router()

const { weather, users, getNextWeatherID, saveWeather } = require('../utils/store')

router.get('/', (req, res) => {
    res.send(weather)
})

router.get('/user/:uid', (req, res) => {
    let userId = req.params.uid
    let idx = weather.findIndex(day => day.userId == userId)

    if (idx == -1) {
        res.status(400).send({msg:"Nincs ilyen azonosítójú felhasználó!"})
        return
    }

    res.send(weather.filter(weatherSingle => weatherSingle.userId == userId))
})

router.get('/:id', (req, res) => {
    let id = req.params.id
    let idx = weather.findIndex(weatherSingle => weatherSingle.id == id)

    if (idx == -1) {
        res.send({msg:"Nincs ilyen azonosítójú időjárás adat!"})
        return
    }

    res.send(weather[idx])
})

router.post('/', (req, res) => {
    let data = req.body
    data.id = getNextWeatherID()
    weather.push(data)
    saveWeather(weather)
    res.send({msg:"Időjárás adat rögzítve!"})
})

router.patch('/:id', (req, res) => {
    let id = req.params.id
    let data = req.body
    let idx = weather.findIndex(weatherSingle => weatherSingle.id == id)

    if (idx > -1) {
        weather[idx] = data
        weather[idx].id = Number(id)
        saveWeather(weather)

        return res.send({msg:"Az időjárás adat sikeresen módosítva!"})
    }

    return res.status(400).send({msg:"Nincs ilyen időjárás adat!"})
})

router.delete('/user/:uid', (req, res) => {
    let userId = req.params.uid
    let idx = users.findIndex(user => user.id == userId)

    if (idx == -1) {
        res.status(400).send({msg:"Nincs ilyen azonosítójú felhasználó!"})
        return
    }

    weather = weather.filter(weatherSingle => weatherSingle.uId != userId)
    saveWeather(weather)

    res.send({msg:"A felhasználó összes időjárás adata törölve!"})
})

router.delete('/:id', (req, res) => {
    let id = req.params.id
    let idx = weather.findIndex(weatherSingle => weatherSingle.id == id)

    if (idx == -1) {
        res.status(400).send({msg:"Nincs ilyen időjárás adat!"})
        return
    }
    
    weather.splice(idx, 1)
    saveWeather(weather)

    res.send({msg:"Időjárás adat sikeresen törölve!"})
})

module.exports = router