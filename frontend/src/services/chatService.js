
let stompClient = null;

export const connectChat = (setMessages) => {

  const socket = new SockJS("http://localhost:8080/chat");

  stompClient = over(socket);

  stompClient.connect({}, () => {

    stompClient.subscribe("/topic/messages", (msg) => {

      const message = JSON.parse(msg.body);

      setMessages(prev => [...prev, message]);

    });

  });

};

export const sendMessage = (message) => {

  stompClient.send(
    "/app/sendMessage",
    {},
    JSON.stringify(message)
  );

  stompClient.send(
    "/app/bot",
    {},
    JSON.stringify(message)
  );

};