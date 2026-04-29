// Smooth scrolling para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Función para el botón CTA
document.querySelector('.cta-button').addEventListener('click', function() {
    alert('¡Gracias por tu interés! Pronto nos pondremos en contacto.');
});

// Validación básica del formulario
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const message = document.querySelector('textarea').value;

    if (name && email && message) {
        alert('Mensaje enviado exitosamente.');
        // Aquí podrías enviar los datos a un servidor
    } else {
        alert('Por favor, completa todos los campos.');
    }
});