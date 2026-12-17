const jwt = require('jsonwebtoken');

const isAuth = (req, res, next) => {
    const token = req.headers?.authorization;
    if (!token) {
        res.writeHead(401, { 'Content-type': 'application/json' });
        res.end('{"message":"Vous n\'êtes pas authentifié"}');
        return false;
    }
    let tokenSplit = token.split(" ");
    if (tokenSplit[0].toLowerCase() !== "bearer" || !tokenSplit[1]) {
        res.writeHead(401, { 'Content-type': 'application/json' });
        res.end('{"message":"Vous n\'êtes pas authentifié"}');
        return false;
    }
    try {
        req.token = jwt.verify(tokenSplit[1], "pgierhipuhréçgjà_veuçhgà_j");
    } catch (e) {
        res.writeHead(401, { 'Content-type': 'application/json' });
        res.end('{"message":"Vous n\'êtes pas authentifié"}');
        return false;
    }

    next();
    return true;
}

module.exports = isAuth;