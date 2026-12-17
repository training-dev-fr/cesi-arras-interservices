const Router = require('./router');
const router = new Router();
const auth = require('./auth.js');
const isAuth = require('./isAuth.js');
const messages = require('./message.js');
const cors = require('cors');
const corsMiddleware = cors({
    origin: "*",
    methods: ['GET','POST','PUT','DELETE','PATCH','OPTIONS'],
    allowedHeaders: "*"
})

router.get('/user', (req, res) => {
    res.writeHead(200, { 'Content-type': 'application/json' });
    const user = {
        id: 5,
        name: "Vaast",
        firstname: "Aurélien"
    }
    return res.end(JSON.stringify(user));
});

router.post('/product', (req, res) => {
    if (!isAuth(req, res)) {
        res.writeHead(401, { 'Content-type': 'application/json' });
        return res.end('{"message":"Vous n\'êtes pas authentifié"}');
    }
    res.writeHead(201, { 'Content-type': 'application/json' });
    return res.end('{"message":"Produit créé"}');
});

router.post('/signin', auth.signin);
router.post('/login', auth.login);
router.post('/message', isAuth, messages.send);
router.get('/message', isAuth, messages.get);

const app = async (req, res) => {
    corsMiddleware(req, res, async () => {
        try {
            let body = '';
            req.on('data', (chunk) => {
                body += chunk;
            });
            req.on('end', async () => {
                if (body) {
                    req.body = JSON.parse(body);
                }
                await router.handle(req, res);

            })

        } catch (error) {
            console.error(error);
            if (!res.headersSent) {
                res.writeHead(500);
            }
            res.end();
        }
    })

}

module.exports = app;