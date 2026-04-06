
import {createServer} from 'node:http';
import {json} from 'node:stream/consumers';
import { randomUUID } from 'node:crypto';

//opcion 1
// process.loadEnvFile('.env') //Lee automaticamente el .env y pone las variables en process.env

//opcion 2
const port = process.env.PORT ?? 3000; // para especificar el puerto desde una variable de entorno ejemplo port=8080 node server.js en caos de no estar definida usa 3000

// Base de datos en memoria de prueba
const users = [
    {id: 1, name: 'Alice'},
    {id: 2, name: 'Bob'},
    
];


//funcion para enviar json mas facil
function sendJson(res, statusCode, data) {
    res.statusCode = statusCode;
    res.setHeader('Content-Type', 'application/json', 'utf-8');
    res.end(JSON.stringify(data));
}


///-----------------------------------------SERVER----------------------------------------x

const server = createServer(async (req, res) => {
    res.setHeader('Content-Type', 'text/plain; charset=utf-8'); // aqui se define el charset para que acepte caracteres especiales

    const [pathname, querystring] = req.url.split('?'); // separa la ruta de los query params para poder usarlos para los filtros etc

    const searcParams = new URLSearchParams(querystring); // objeto para manejar los query params mas facilmente

    //-----------------------------------------RUTA RAIZ----------------------------------------x
    if (pathname === '/') {
        return res.end('Hola, este es un servidor HTTP básico en Node.js 💡 \n');
    }


//-----------------------------------------GET----------------------------------------x

    if (req.method === 'GET') {
        if (pathname === '/users') {
            const limit = Number(searcParams.get('limit')) || users.length; // permite limitar la cantidad de usuarios devueltos // default devuelve todos ejemplo ?limit=1

            const offset = Number(searcParams.get('offset')) || 0; // permite definir desde que usuario empezar a devolver // default desde el primero ejemplo ?offset=1

            const paginatedUsers = users.slice(offset, offset + limit); // obtiene los usuarios segun el offset y limit

            return sendJson(res, 200, paginatedUsers);
        }
            return sendJson(res, 200, users);
        }

    //-----------------------------------------POST----------------------------------------

    if (req.method === 'POST' && req.url === '/users') {
        const body = await json(req)
        if (!body.name) {
            return sendJson(res, 400, {error: 'El campo "name" es obligatorio'});
        }
        if (typeof body.name !== 'string') {
            return sendJson(res, 400, {error: 'El campo "name" debe ser una cadena de texto'});
        }
    const newUser = {
        id: randomUUID(),
        name: body.name,
    };
    users.push(newUser);
    return sendJson(res, 201, newUser);
}
//-----------------------------------------NOT FOUND----------------------------------------
    else {
        res.statusCode = 404;
        res.end('Página no encontrada');
    }
});


//-----------------------------------------SERVER LISTEN----------------------------------------

server.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});