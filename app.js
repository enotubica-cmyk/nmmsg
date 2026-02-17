const socket = io();
let username = '';

function join() {
    username = document.getElementById('username').value.trim();
    if (!username) return alert('Введите имя');

    socket.emit('join', username);

    document.getElementById('join-screen').classList.add('hidden');
    document.getElementById('chat-screen').classList.remove('hidden');
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    if (!text) return;

    socket.emit('send_message', { username, text });
    input.value = '';
}

socket.on('new_message', (data) => {
    const div = document.createElement('div');
    div.className = 'message';
    div.innerText = data.username + ': ' + data.text;
    document.getElementById('messages').appendChild(div);
});

socket.on('users', (userList) => {
    const usersDiv = document.getElementById('users');
    usersDiv.innerHTML = '';
    userList.forEach(u => {
        const div = document.createElement('div');
        div.innerText = '🟢 ' + u;
        usersDiv.appendChild(div);
    });
});
