const canvas = document.getElementById("miCanvas");
        const ctx = canvas.getContext("2d");

        // Dibujar un cuadro pequeño (rojo)
        ctx.fillStyle = 'red';
        ctx.fillRect(20, 20, 60, 60); // (x, y, ancho, alto)