const fs = require('fs')
const path = require('path')

const USERS_FILE = path.join(__dirname,'..' , 'database', 'users.json')
const WEATHER_FILE = path.join(__dirname, '..', 'database', 'weather.json')

let users = []
let weather = []

initStore()

function loadUsers() {
    if (fs.existsSync(USERS_FILE)) {
        const raw = fs.readFileSync(USERS_FILE);
        try {
            users = JSON.parse(raw)
        } catch (error) {
            console.log("Hiba az adatok beolvasása során!", error)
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
    loadWeather()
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

function loadWeather() {
    if (fs.existsSync(WEATHER_FILE)) {
        const raw = fs.readFileSync(WEATHER_FILE);
        try {
            weather = JSON.parse(raw);
        } catch (error) {
            console.log("Hiba az időjárás adatok beolvasása során!", error);
            weather = [];
        }
    } else {
        saveWeather(weather);
    }
}

function saveWeather(weather) {
    fs.writeFileSync(WEATHER_FILE, JSON.stringify(weather));
    weather = [...weather, weather]
}

function getNextWeatherID() {
    let nextID = 1;
    if (weather.length === 0) {
        return nextID;
    }

    let maxindex = 0;
    for (let i = 1; i < weather.length; i++) {
        if (weather[i].id > weather[maxindex].id) {
            maxindex = i;
        }
    }
    return weather[maxindex].id + 1;
}

module.exports = {initStore, saveUsers, getNextID, IsEmailExists, saveWeather, getNextWeatherID, users, weather}