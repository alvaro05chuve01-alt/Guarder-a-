document.addEventListener('DOMContentLoaded', function() {
    // Funcionalidad del Modal de la galería
    var modal = document.getElementById("myModal");
    var modalImg = document.getElementById("img01");

    window.openModal = function(src) {
        modal.style.display = "block";
        modalImg.src = src;
    }

    var span = document.getElementsByClassName("close")[0];

    span.onclick = function() {
        modal.style.display = "none";
    }

    // Funcionalidad del formulario de contacto
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const mensaje = document.getElementById('mensaje').value;

        if (nombre && email && mensaje) {
            alert(`¡Gracias por tu mensaje, ${nombre}! Nos pondremos en contacto contigo pronto.`);
            form.reset();
        }
    });
});