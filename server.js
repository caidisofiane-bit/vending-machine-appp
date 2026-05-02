const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

let commandePente = "WAIT"; // L'état par défaut

// Route pour que ton téléphone dise "Ouvre-toi"
app.get('/open', (req, res) => {
    commandePente = "OPEN";
    res.send("Ordre d'ouverture envoyé !");
});

// Route pour que l'ESP32 vienne lire l'ordre
app.get('/status', (req, res) => {
    res.send(commandePente);
    // Une fois que l'ESP32 a lu "OPEN", on repasse à "WAIT"
    if (commandePente === "OPEN") {
        commandePente = "WAIT";
    }
});

app.listen(PORT, () => {
    console.log(`Serveur prêt sur le port ${PORT}`);
});