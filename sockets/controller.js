import { TicketControl } from '../models/ticket-control.js';

const ticketControl = new TicketControl();

const socketController = (socket, io) => {
    
    console.log('Cliente conectado', socket.id );

    socket.emit( 'ultimo-ticket', ticketControl.ultimo );
    socket.emit( 'estado-actual', ticketControl.ultimos4 );
    socket.emit( 'tickets-pendientes', ticketControl.tickets.length );

    socket.on('disconnect', () => {
        console.log('Cliente desconectado', socket.id );
    });

    socket.on( 'siguiente-ticket', ( payload, callback ) => {
        
        const siguiente = ticketControl.siguiente();
        callback( siguiente );

        io.emit( 'tickets-pendientes', ticketControl.tickets.length );
        
    });

    socket.on('atender-ticket', ( { escritorio }, callback ) => {
        
        if ( !escritorio ) {
            return callback({
                ok: false,
                msg: 'El escritorio es obligatorio'
            });
        }

        const ticket = ticketControl.atenderTicket( escritorio );

        callback({ ok: true, ticket });

        // TODO: notificar cambio en los ultimos 4
        io.emit( 'ultimo-ticket', ticketControl.ultimo );
        io.emit( 'estado-actual', ticketControl.ultimos4 );
        io.emit( 'tickets-pendientes', ticketControl.tickets.length );

    });

    // Mantener el evento original de ejemplo
    socket.on('reset-conteo', (payload, callback) => {
        ticketControl.resetConteo();

        // Notificar a todos los clientes sobre el reseteo
        io.emit('ultimo-ticket', ticketControl.ultimo);
        io.emit('estado-actual', ticketControl.ultimos4);
        io.emit('tickets-pendientes', ticketControl.tickets.length);

        callback({ ok: true });
    });

    socket.on('enviar-mensaje', ( payload, callback ) => {
        const id = 123456789;
        callback( id );
        socket.broadcast.emit('enviar-mensaje', payload );
    });

}

export {
    socketController
}