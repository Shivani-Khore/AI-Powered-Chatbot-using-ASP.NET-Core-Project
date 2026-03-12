function sendMessage() {

    let input = document.getElementById("messageInput");
    let message = input.value;

    if (message.trim() === "") return;

    let chatBox = document.getElementById("chatBox");

    // user message
    let userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.innerText = message;

    chatBox.appendChild(userDiv);

    input.value = "";

    fetch('/Chat/SendMessage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: message })
    })
        .then(response => response.json())
        .then(data => {

            let botDiv = document.createElement("div");
            botDiv.className = "bot-message";
            botDiv.innerText = data.reply;

            chatBox.appendChild(botDiv);

        });

}