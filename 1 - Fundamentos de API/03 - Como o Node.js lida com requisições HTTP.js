/*
  Como o Node.js lida com requisições HTTP:

    Enviando dados:

      Quando um cliente (como um naveegador) envia uma requisição HTTP para um servidor, essa requisição pode incluir dados em um corpo (bpdy).

        ex: {"name": "Teclado", "price": "120.50"}

  Como lida:

    Quando uma requisição chega ao servidor, o corpo da requisição não é imediatamente disponível como uma propriedade simples. Isso ocorre porque o corpo pode ser grande e chega ao servidor como um fluxo (strem) de dados, dividido em pedaços (chunks).
*/

// Importando o pacote HTTP - ES MODULES
import http from "node:http"

// é muito comum o padrão: req -> request, res -> response
const server = http.createServer( async (req, res) => {
  const { method, url } = req
  
  if(method === "GET" && url === "/products"){
    return res.end("LISTA DE PRODUTOS!")
  }

  if(method === "POST" && url === "/products"){

    const buffers = []

    for await (const chunk of req){
      buffers.push(chunk)
    }

    // Traduz as chunks para strings, tornando-as legíveis
    console.log(Buffer.concat(buffers).toString())

    return res.writeHead(201).end("PRODUTO CADASTRADO!")
  }

  return res.writeHead(404).end("Rota não encontrada!")
})

// Aqui é passado o número da porta onde o servidor vai atender as requisições
server.listen(3333)

// --watch é necessário para fazer alterações sem precisar reiniciar o servidor 