const express = require('express');
const cors = require('cors'); // Pour autoriser ton interface Base 44
const app = express();
app.use(cors());

let commande = "WAIT";

app.get('/open', (req, res) => {
    commande = "OPEN";
    res.send("Ordre envoyé !");
});

app.get('/status', (req, res) => {
    res.send(commande);
    if (commande === "OPEN") commande = "WAIT";
});

app.listen(process.env.PORT || 3000);