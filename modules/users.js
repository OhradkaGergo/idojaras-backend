const express = require('express')
const router = express.Router()

const {users, IsEmailExists, getNextID, saveUsers} = require('../utils/store')

router.get('/', (req, res) => {
    res.send(users)
})

router.get('/:id', (req, res) => {
    let id = req.params.id
    let idx = users.findIndex(user => user.id == id)

    if (idx > -1) {
        return res.send(users[idx])
    }

    return res.status(400).send({ msg: "Nincs ilyen azonosítójú felhasználó!" })
});

router.post('/', (req, res) => {
    let data = req.body

    if (IsEmailExists(data.email)) {
        return res.status(400).send({ msg: "Ez az email cím már regisztrált!" })
    }

    data.id = getNextID()
    users.push(data)
    saveUsers(users)

    res.send({ msg: "A felhasználó regisztrálva!" })
})

router.post('/login', (req, res) => {
    let { email, password } = req.body
    let loggedUser = {}

    users.forEach(user => {
        if (user.email == email && user.password == password) {
            loggedUser = user
            return
        }
    })

    res.send(loggedUser)
})

router.delete('/:id', (req, res) => {
    let id = req.params.id
    let idx = users.findIndex(user => user.id == id)
    
    if (idx > -1) {
        users.splice(idx, 1)
        saveUsers(users)
        return res.send({ msg: "A felhasználó törölve!" })
    }

    return res.status(400).send({ msg: "Nincs ilyen azonosítójú felhasználó!" })
});

router.patch('/profile', (req, res) => {
    let data = req.body
    let idx = users.findIndex(user => user.id == data.id)

    if (data.name == users[idx].name && data.email == users[idx].email) {
        return res.status(400).send({ msg: "Sikertelen módosítás: változatlan adatok!" })
    }

    if (data.name == users[idx].name && IsEmailExists(data.email)) {
        return res.status(400).send({ msg: "Ez az email cím már regisztrált!" })
    }

    users[idx].email = data.email
    users[idx].name = data.name
    saveUsers(users)
    
    return res.send({ msg: "A felhasználó módosítva!" })
});

router.patch('/passmod', (req, res) => {
    let data = req.body
    let idx = users.findIndex(user => user.id == data.id)

    if (data.newPassword == users[idx].password) {
        return res.status(400).send({ msg: "Sikertelen módosítás: a jelszó már jelenleg használt!" })
    }

    users[idx].password = data.newPassword
    saveUsers(users)

    return res.send({ msg: "A jelszó módosítva!" })
});

module.exports = router