const express = require('express');
const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.use(express.static('public'));

let users = {};

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);

    socket.on('join', (username) => {
        users[socket.id] = username;
        io.emit('users', Object.values(users));
    });

    socket.on('send_message', (data) => {
        io.emit('new_message', data);
    });

    socket.on('disconnect', () => {
        delete users[socket.id];
        io.emit('users', Object.values(users));
        console.log('User disconnected');
    });
});

http.listen(3000, () => {
    console.log('Server running on port 3000');
});
