/*
  O Node.js não é uma linguagem de programação. JavaScript é a linguagem de programação que o node é capaz de executar.

  O Node.js foi criado por Ryan Dahl em 2009 no decorrer de uma análise de como as páginas da web funcionam.

  Se os browsers conseguem compreender Js, como podemos utilizar esse mecanismo em uma plataforma que entenda Js para outros propósitos ? 

  O Node.js é baseado na V8 Js Engine do google chrome, que é um interpretador Js (o coração que processa todo o código Js para a máquina compreender fora do navegador)

  Js para diferentes propósitos:
    - Node.js -> Backend 
    - React -> Frontend 
    - React Native -> Mobile
    - Eletron -> Desktop
*/

// Criando uma API que devolve um JSON

// importando modulo http
const http = require("http")

// Criando servidor que enviará uma req e receberá uma res 
const server = http.createServer((req, res) => {

  // Retornando uma resposta do tipo json
  res.setHeader("content-Type, application/json");

  
  res.end(JSON.stringify(
    {
      nome: "Jose",
      profissao:"Dev"
    }
  ))
});

server.listen(3000)