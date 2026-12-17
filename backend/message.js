const messages = [];
const {getById} = require('./auth.js');
const {getIo} = require('./socketManager.js');

exports.send = (req,res) => {
    let user = getById(req.token.id);
    const message = {
        email: user.email,
        message: req.body.message,
        date: Date.now()
    }
    messages.push(message);
    const io = getIo();
    io.emit("new-message",JSON.stringify(message));
    res.writeHead(201,{"Content-Type":"application/json"});
    res.end(JSON.stringify(message));
}

exports.get = (req,res) => {
    res.writeHead(200,{"Content-Type":"application/json"});
    res.end(JSON.stringify(messages)); 
}