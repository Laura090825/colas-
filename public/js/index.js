const socket = io();

document.addEventListener('DOMContentLoaded', (event) => {
    const btnReset = document.querySelector('#btn-reset');
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            socket.emit('reset-conteo', null, (response) => {
                if (response.ok) {
                    console.log('El conteo de tickets ha sido reiniciado.');
                    // Opcional: actualizar la UI si es necesario
                } else {
                    console.error('Error al reiniciar el conteo de tickets.');
                }
            });
        });
    }
});