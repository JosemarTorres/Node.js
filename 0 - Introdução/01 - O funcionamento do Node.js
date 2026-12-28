/*
  O funcionamento do Node.js:

    - Single Thread:

      No Node.js há uma úniica thread principal que executa o código Js. Esse único thread é responsável por lidar com todas as requisições, executar funções e gerenciar operações de I/O.

    - No-blocking I/O:

      A eficiência vem do fato de que essa thread não fica bloqueado esperando as operações de I/O terminem; em vez disso, ele delega essas operações e continua processando outras tarefas. 

    - Call Stack:

      Cada função que precisa ser executada é colocada na pilha (stack). O Node.js executa a função no topo da pilha e quando essa função termina, ela remove da pilha e passa para a próxima.

    - Event Loop:

      Monitora a Call Stack e a fila de eventos(event queue). Se a Call Stack estiver vazia, ele pega a próxima tarefa da fila de eventos e a coloca na Call Stack para ser executada.
*/