class Router {
    constructor() {
        this.routes = [];
    }

    get(url, ...handlers) {
        this.routes.push({method:'GET', url, handlers});
    }

    post(url, ...handlers) {
        this.routes.push({method:'POST', url, handlers});
    }

    put(url, ...handlers) {
        this.routes.push({method:'PUT', url, handlers});
    }

    patch(url, ...handlers) {
        this.routes.push({method:'PATCH', url, handlers});
    }

    delete(url, ...handlers) {
        this.routes.push({method:'DELETE', url, handlers});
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
        let index = 0;
        const executeHandler = async () => {
            route.handlers[index++](req,res,executeHandler);
        }
        

        await executeHandler();
    }
}

module.exports = Router;