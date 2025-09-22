const express = require('express')
const router = express.Router()

const {users, IsEmailExists, getNextID, saveUsers} = require('../utils/store')

router.get('/', (req, res) => {
    res.send(users)
})

router.get(':/id', (req, res) => {
    let id = req.params.id
    let idx = users.findIndex(user => user.id == id)
    if (idx > -1) {
        return res.send(users[idx])
    }
    return res.status(400).send({msg:"Nincs ilyen azonosítójú felhasnáló!"})
})

router.post('/', (req, res) => {
    let data = req.body
    if (IsEmailExists(data.email)) {
        return res.status(400).send({msg:"Ez az email már regisztrált!"})
    }
    data.id = getNextID()
    users.push(data)
    saveUsers()
    res.send({msg:"Regisztrálva!"})
})