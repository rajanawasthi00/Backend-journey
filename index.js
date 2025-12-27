require('dotenv').config()
const express = require('express');
const app = express();
const port = 3000;

app.get('/', function (req, res) {
    res.send("hello world")
})

app.get('/login', function (req, res) {
    res.send("login page is here")
})

app.get('/signup', function (req, res) {
    res.send("sign up page is here")
})

app.get('/yt', function (req, res) {
    res.send("<h1> youtube is here avilable </h1>")
})

app.listen(process.env.PORT, function () {
    console.log(`app listing on port ${port}`)
})