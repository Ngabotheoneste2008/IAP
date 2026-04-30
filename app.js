const express = require("express");
const homePage = require("./home");
const contactPage = require("./contact");
const aboutPage = require("./about");
const videosPage = require("./videos");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send(homePage);
});

app.get("/contact", (req, res) => {
    res.send(contactPage);
});

app.get("/about", (req, res) => {
    res.send(aboutPage);
});

app.get("/videos", (req, res) => {
    res.send(videosPage);
});

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`);
});