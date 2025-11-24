const http = require('http');
const {URL} = require('url');
const bodyParser = require('./helpers/bodyParser');
const routes = require('./routes');

const server = http.createServer((request, response) => {
    const parsedUrl = new URL(`http://localhost:3000${request.url}`)
    console.log(`Request method: ${request.method} | Enpoint: ${parsedUrl.pathname}`);

    let { pathname } = parsedUrl;

    const splitEndpoint = pathname.split('/').filter(Boolean);
    let id = null;

    if(splitEndpoint.length > 1){
        pathname = `/${splitEndpoint[0]}/:id`;
        id = splitEndpoint[1];
    }

    const route = routes.find((routeObj) => {
        return routeObj.endpoint === pathname && routeObj.method === request.method;
    });

    if(route){
        request.query = Object.fromEntries(parsedUrl.searchParams);
        request.params = { id };

        response.send = (stausCode, body) =>{
            response.writeHead(stausCode, {'Content-type':'text/html'});
            response.end(JSON.stringify(body));
        }

        if(['POST', 'PUT', 'PATH'].includes(request.method)){
            bodyParser(request, () => route.handler(request, response));
        } else {
            route.handler(request, response);
        }

    } else {
        response.writeHead(404, {'Content-type':'text/html'});
        response.end(`<h1>Error 404 not found</h1> <h3>Cannot ${request.method} ${request.url}</h3>`);
    }
});

server.listen(3000, () => console.log('Subiu a fera! http://localhost:3000'));