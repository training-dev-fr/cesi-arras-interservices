let sendButton = document.querySelector('#send-message');
let message = document.querySelector('#new-message');
import config from './config.js';

const socket = io(`${config.protocol}://${config.server}:3000`);

socket.on('connect', () => {
    console.log("Connecté au serveur via socket : " + socket.id)
})

socket.on('new-message', (data) => {
    data = JSON.parse(data);
    document.querySelector('.message').innerHTML += `<div class="mess">
                                                            <div class="header">
                                                                <div class="user">${data.email}</div>
                                                                <div class="date">${(new Date(data.date).toLocaleDateString())}</div>
                                                            </div>
                                                            <div class="message">${data.message}</div>
                                                        </div>`;
})

sendButton.addEventListener('click', async function () {
    let result = await fetch(`${config.protocol}://${config.server}:3000/message`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "bearer " + localStorage.getItem('token')
        },
        body: JSON.stringify({ message: message.value })
    });
    let data = await result.json();
})