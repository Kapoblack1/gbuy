# Módulo de Chat com Socket.io — GoBuy

## Tecnologias Utilizadas

- **Node.js**: Plataforma para executar JavaScript no backend.
- **Socket.io**: Biblioteca para comunicação em tempo real via WebSockets.
- **MongoDB**: Banco de dados NoSQL para persistência das mensagens.
- **React Native + Expo**: Framework para desenvolvimento do app mobile.

---

## Para que servem essas tecnologias?

- **Node.js**: Permite criar servidores escaláveis e rápidos usando JavaScript.
- **Socket.io**: Facilita a troca de mensagens instantâneas entre cliente e servidor, ideal para chats.
- **MongoDB**: Armazena conversas e usuários de forma flexível.
- **React Native/Expo**: Cria apps nativos para Android/iOS usando JavaScript.

---

## Exemplos Básicos

### Backend (Node.js + Socket.io)
```js
const http = require('http');
const socketio = require('socket.io');
const server = http.createServer();
const io = socketio(server);

io.on('connection', (socket) => {
  console.log('Novo usuário conectado:', socket.id);
  socket.on('sendMessage', (msg) => {
    io.emit('receiveMessage', msg);
  });
});

server.listen(3000);
```

### Frontend (React Native + Socket.io-client)
```js
import io from 'socket.io-client';
const socket = io('http://localhost:3000');

socket.on('receiveMessage', (msg) => {
  // Exibir mensagem no chat
});

function enviarMensagem(msg) {
  socket.emit('sendMessage', msg);
}
```

---

## Como foi aplicado no GoBuy

### Estrutura do Chat
- **Vendedores e compradores** podem conversar em tempo real.
- Cada usuário entra em uma "sala" identificada pelo seu ID.
- Mensagens são enviadas e recebidas instantaneamente usando eventos do Socket.io.
- As conversas são salvas no MongoDB para histórico.

### Exemplo real do projeto

#### Backend (`back-end/socket.js`)
```js
io.on('connection', (socket) => {
  socket.on('join', (userId) => {
    socket.join(userId);
  });

  socket.on('sendMessage', (data) => {
    // Salvar no MongoDB
    // ...
    // Enviar para destinatário
    io.to(data.receiverId).emit('receiveMessage', data);
  });
});
```

#### Frontend (`goebuy/src/screens/ChatScreen.js`)
```js
useEffect(() => {
  socket.on('receiveMessage', (msg) => {
    setMessages(prev => [...prev, msg]);
  });
}, []);

function enviarMensagem(msg) {
  socket.emit('sendMessage', {
    senderId,
    receiverId,
    text: msg,
  });
}
```

---

## Resumo
- **Socket.io** permite chat em tempo real entre vendedores e compradores.
- O backend gerencia salas e persistência das mensagens.
- O frontend escuta e envia eventos para atualizar o chat instantaneamente.

---

> Este módulo pode ser adaptado para qualquer app que precise de comunicação instantânea!
