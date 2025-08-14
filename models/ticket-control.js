import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class Ticket {
    constructor( numero, escritorio ) {
        this.numero = numero;
        this.escritorio = escritorio;
    }
}







class TicketControl {

    constructor() {
        this.ultimo   = 0;
        this.hoy      = new Date().getDate();
        this.tickets  = [];
        this.ultimos4 = [];

        this.init();
    }

    get toJson() {
        return {
            ultimo: this.ultimo,
            hoy: this.hoy,
            tickets: this.tickets,
            ultimos4: this.ultimos4,
        }
    }

    init() {
        try {
            const dbPath = path.join( __dirname, '../db/data.json' );
            const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
            
            if ( data.hoy === new Date().getDate() ) {
                this.ultimo = data.ultimo;
                this.tickets = data.tickets.map( ticket => new Ticket(ticket.numero, ticket.escritorio) );
                this.ultimos4 = data.ultimos4.map( ticket => new Ticket(ticket.numero, ticket.escritorio) );
            } else {
                // Es otro día
                this.guardarDB();
            }
        } catch (error) {
            console.log('No se pudo cargar la base de datos, iniciando con valores por defecto');
            this.guardarDB();
        }
    }

    guardarDB() {
        try {
            const dbPath = path.join( __dirname, '../db/data.json' );
            
            // Crear directorio si no existe
            const dbDir = path.dirname(dbPath);
            if (!fs.existsSync(dbDir)) {
                fs.mkdirSync(dbDir, { recursive: true });
            }
            
            fs.writeFileSync( dbPath, JSON.stringify( this.toJson, null, 4 ) );
        } catch (error) {
            console.error('Error al guardar la base de datos:', error);
        }
    }

    siguiente() {
        this.ultimo += 1;
        const ticket = new Ticket( this.ultimo, null );
        this.tickets.push( ticket );

        this.guardarDB();
        return 'Ticket ' + ticket.numero;
    }

    atenderTicket( escritorio ) {
        
        // No tenemos tickets
        if ( this.tickets.length === 0 ) {
            return null;
        }

        const ticket = this.tickets.shift();
        ticket.escritorio = escritorio;

        this.ultimos4.unshift( ticket );

        if ( this.ultimos4.length > 4 ) {
            this.ultimos4.splice(-1,1);
        }

        this.guardarDB();

        return ticket;
    }

    resetConteo() {
        this.ultimo = 0;
        this.tickets = [];
        this.ultimos4 = [];
        this.guardarDB();
        console.log('Conteo de tickets reiniciado.');
    }
}



export { TicketControl };