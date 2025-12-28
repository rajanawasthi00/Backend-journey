// require('dotenv').config()
//style common js for syncronus 
// const express = require('express');
// const app = express();
// const port = 3000;

// app.get('/', function (req, res) {
//     res.send("hello world")
// })

// app.get('/login', function (req, res) {
//     res.send("login page is here")
// })

// app.get('/signup', function (req, res) {
//     res.send("sign up page is here")
// })

// app.get('/yt', function (req, res) {
//     res.send("<h1> youtube is here avilable </h1>")
// })

// app.listen(process.env.PORT, function () {
//     console.log(`app listing on port ${port}`)
// })

//module style syntex for module js async style

import express from "express";
const app = express();

app.get('/', function (req, res) {
    res.send(`server is here and request is`)
})

app.get('/joke', function (req, res) {
    const data = [
        {
            "id": 1,
            "category": "programming",
            "setup": "Why do programmers prefer dark mode?",
            "punchline": "Because light attracts bugs."
        },
        {
            "id": 2,
            "category": "tech",
            "setup": "Why did the developer go broke?",
            "punchline": "Because he used up all his cache."
        },
        {
            "id": 3,
            "category": "general",
            "setup": "Why don’t scientists trust atoms?",
            "punchline": "Because they make up everything."
        },
        {
            "id": 4,
            "category": "programming",
            "setup": "Why was the JavaScript developer sad?",
            "punchline": "Because he didn’t know how to 'null' his feelings."
        },
        {
            "id": 5,
            "category": "office",
            "setup": "Why did the employee bring a ladder to work?",
            "punchline": "Because he wanted to reach the next level."
        }
    ]
    res.send(data);
})



const port =process.env.PORT || 3000;

app.listen(port, function () {
    console.log(`server listen in ${port}`)
})