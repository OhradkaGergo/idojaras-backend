const express = require('express')
var cors = require('cors')

const { initStore } = require('./utils/store')

const userRoutes = require('./modules/users')
const weatherRoutes = require('./modules/weather')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))

initStore()

app.use('/users', userRoutes)
app.use('/weather', weatherRoutes)

app.get('/', (req, res) => {
    res.send({ msg: 'Időjárás backend' })
})

app.listen(3000, () => {
    console.log('Szerver fut itt: http://localhost:3000')
})