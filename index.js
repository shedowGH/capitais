// importações de bibliotecas e configurações básicas
const http = require("http");
const porta = 3000;
const express = require("express"); // Linha adicionada
const app = express(); // Linha adicionada
const morgan = require("morgan");


app.use(morgan("dev"));
// Criação do servidor
app.get("/", (req, res) => {
  res.send("rota raiz");
 });
  app.get("/contato", (req, res) => {
  res.send("rota contato");
});

app.get("/sobre", (req, res) => {
  res.send("rota sobre");
});

app.get("/sp", (req, res) => {
  res.send("são paulo");
});

app.get("/rj", (req, res) => {
  res.send("Rio de Janeiro");
});

app.use((req, res) => {
  res.status(404).send("Página não encontrada!");
});
// Coloca o servidor no ar
app.listen(porta, () => {
  console.log("Servidor rodando legalzao");
  console.log("Endereco: http://localhost:" + porta);
});
