import express from 'express'
import cors from 'cors'
import http from 'http'
import { Server as IOServer } from "socket.io"
import { socketController } from '../sockets/controller.js'

class Server {

    constructor() {
        this.app    = express();
        this.port   = process.env.PORT || 8082;
        this.server = http.createServer( this.app );
        this.io     = new IOServer( this.server, {
            cors: {
                origin: "*",
                methods: ["GET", "POST"]
            }
        });

        this.paths = {};

        // Middlewares
        this.middlewares();

        // Rutas de mi aplicación
        this.routes();

        // Sockets
        this.sockets();
    }

    middlewares() {
        // CORS
        this.app.use( cors() );

        // Directorio Público
        this.app.use( express.static('public') );
    }

    routes() {
        // Aquí puedes agregar tus rutas adicionales si las necesitas
        // this.app.use( this.paths.auth, require('../routes/auth'));
    }

    sockets() {
        this.io.on('connection', (socket) => socketController(socket, this.io));
    }

    listen() {
        this.server.listen( this.port, () => {
            console.log('Servidor corriendo en puerto', this.port );
        });
    }
}

export { Server };