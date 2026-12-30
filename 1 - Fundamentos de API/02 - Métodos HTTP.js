/*
  Métodos HTTP:

    relembrando a relação entre cliente e servidor:
      
                REQ    
      CLIENT <---------> API
                RES
      
    A API sempre deve devolver uma resposta ao cliente.

    Métodos HTTP são um conjunto de métodos de requisição responsáveis por indicar a ação a ser executada dentro da API. 

      - GET -> Leitura
      - POST -> Criação
      - PUT -> Atualizar 
      - DELETE -> Deletar 
      - PATCH -> Atualização Parcial

      Exemplos de métodos HTTP:

        Mesma rota, porém ações diferentes. 

        - GET -> https://meuserevidor.com.br/products
        - POST -> https://meuserevidor.com.br/products

    HTTP response status codes:

      Os códigos de status de resposta HTTP indicam o status de uma solicitação. Por exemplo, se uma solicitação HTTP específica foi concluída com êxito.

        - 1xx -> Respostas informatívas 
                -> 102: Processando

        - 2xx -> Sucesso
                -> 200: Requisição bem sucedida
                -> 201: Criado - geralmente utilizado para o POST após uma inserção

        - 3xx -> Redirecionamento
                -> 301: Movido permanentemente
                -> 302: Movido

        - 4xx -> Erro de cliente
                -> 400: Bad request
                -> 401: Não autorizado 
                -> 404: Não encontrado
                
        - 5xx -> Erro no servidor
                -> Erro interno
*/
