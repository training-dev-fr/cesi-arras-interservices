const jwt = require('jsonwebtoken');

const isAuth = (req, res) => {
    const token = req.headers?.authorization;
    if (!token) {
        return false;
    }
    let tokenSplit = token.split(" ");
    if (tokenSplit[0].toLowerCase() !== "bearer" || !tokenSplit[1]) {
        return false;
    }
    try {
        const payload = jwt.verify(tokenSplit[1], "pgierhipuhréçgjà_veuçhgà_j");
    }catch(e){
        return false;
    }
    return true;
}

module.exports = isAuth;