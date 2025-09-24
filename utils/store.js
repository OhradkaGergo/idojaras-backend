const fs = require('fs')
const path = require('path')

const USERS_FILE = path.join(__dirname,'..' , 'database', 'users.json')
const WEATHER_FILE = path.join(__dirname, '..', 'database', 'weather.json')

let users = []
let weather = []

loadUsers()

function loadUsers() {
    if (fs.existsSync(USERS_FILE)) {
        const raw = fs.readFileSync(USERS_FILE);
        try {
            users = JSON.parse(raw)
        } catch (err) {
            console.log("Hiba az adatok beolvasása során!", err)
            users = []
        }
    } else {
        saveUsers(users)
    }
}

function saveUsers(users) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users))
}

function initStore() {
    loadUsers()
    //loadweather() egyszer csak
}

function getNextID() {
    let nextID = 1
    if (users.length == 0) {
        return nextID
    }

    let maxindex = 0
    for (let i = 1; i < users.length; i++) {
        if (users[i].id > users[maxindex].id) {
            maxindex = i
        }
    }
    return users[maxindex].id + 1
}

function IsEmailExists(email) {
    let exists = false
    users.forEach(user => {
        if (user.email == email) {
            exists = true
            return
        }
    })
    return exists
}

function saveWeather(weather) {
    fs.writeFileSync(WEATHER_FILE, JSON.stringify(weather))
}

function getNextWeatherID() {
    let nextID = 1
    if (weather.length == 0) {
        return nextID
    }

    let maxindex = 0
    for (let i = 0; i < weather.length; i++) {
        if (weather[i].id > weather[maxindex].id) {
            maxindex = 1
        }
    }
    return weather[maxindex].id + 1
}

module.exports = {initStore, saveUsers, getNextID, IsEmailExists, saveWeather, getNextWeatherID, users, weather}