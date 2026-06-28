const express = require("express");

const app = express();

const PORT = process.env.PORT || 8080;

app.get("/", (req, res) => {
    res.send("<h1>Node.js Application Successfully Deployed!</h1>");
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});