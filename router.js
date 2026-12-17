class Router {
    constructor() {
        this.routes = [];
    }

    get(url, handler) {
        this.routes.push({method:'GET', url, handler});
    }

    post(url, handler) {
        this.routes.push({method:'POST', url, handler});
    }

    put(url, handler) {
        this.routes.push({method:'PUT', url, handler});
    }

    patch(url, handler) {
        this.routes.push({method:'PATCH', url, handler});
    }

    delete(url, handler) {
        this.routes.push({method:'DELETE', url, handler});
    }

    async handle(req,res){
        const url = new URL(req.url,'http://localhost');

        const route = this.routes.find(route => {
            return route.method === req.method && route.url === url.pathname
        });

        if(!route){
            res.writeHead(404);
            return res.end('Not Found');
        }

        await route.handler(req,res);
    }
}

module.exports = Router;