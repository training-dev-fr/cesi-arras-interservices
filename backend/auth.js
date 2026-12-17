const users = [];
let currentId = 1;
const argon2 = require('argon2');
const jwt = require('jsonwebtoken');

exports.signin = async (req, res) => {
    if (!req.body.email || req.body.email.trim() === "") {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end({ "error": "L'email est requis" });
    }
    if (!req.body.password || req.body.password.trim() === "") {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end({ "error": "Le mot de passe est requis" });
    }
    const hash = await argon2.hash(req.body.password, {
        type: argon2.argon2id,
        memoryCost: 65536,
        timeCost: 3,
        parallelism: 4
    });
    users.push({
        id: currentId++,
        email: req.body.email,
        password: hash
    });
    res.writeHead(201, { "Content-Type": "application/json" });
    res.end('{ "message": "Inscription réussie" }');
}

exports.login = (req, res) => {
    let user = users.find(u => u.email === req.body.email);
    if (!user) {
        res.writeHead(401, { "Content-Type": "application/json" });
        return res.end({ "error": "Email ou mot de passe incorrect" });
    }
    if (!argon2.verify(user.password, req.body.password)) {
        res.writeHead(401, { "Content-Type": "application/json" });
        return res.end({ "error": "Email ou mot de passe incorrect" });
    }
    res.writeHead(200, { "Content-Type": "text/plain" });
    const token = jwt.sign({
        id: user.id,
    },"pgierhipuhréçgjà_veuçhgà_j");
    res.end(token);
}

exports.getById = (id) => {
    let user = users.find(u => u.id === id);
    if(!user){
        throw new Error("User not found");
    }
    return {
        email: user.email
    }
}