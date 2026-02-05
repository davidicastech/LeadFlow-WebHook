const express = require("express");
const app = express();

app.get("/webhook", (req, res) => {
  const VERIFY_TOKEN = "meu_token_de_teste";

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    res.status(200).send(challenge);
  } else {
    res.sendStatus(403);
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando");
});
