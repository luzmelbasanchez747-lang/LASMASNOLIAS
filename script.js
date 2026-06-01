document.addEventListener('DOMContentLoaded', () => {
    // Seleccionamos todos los elementos de la galería y los botones
    const items = document.querySelectorAll('.gallery-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    let currentIndex = 0;

    // Función principal para cambiar la imagen visible
    function showImage(index) {
        // Removemos la clase activa de la imagen actual
        items[currentIndex].classList.remove('active');
        
        // Actualizamos el índice asegurándonos de que sea cíclico
        if (index >= items.length) {
            currentIndex = 0;
        } else if (index < 0) {
            currentIndex = items.length - 1;
        } else {
            currentIndex = index;
        }
        
        // Añadimos la clase activa a la nueva imagen
        items[currentIndex].classList.add('active');
    }

    // Eventos de click para los botones
    nextBtn.addEventListener('click', () => {
        showImage(currentIndex + 1);
    });

    prevBtn.addEventListener('click', () => {
        showImage(currentIndex - 1);
    });

    // Opcional: Cambio automático cada 5 segundos si el usuario no interactúa
    let autoSlide = setInterval(() => {
        showImage(currentIndex + 1);
    }, 5000);

    // Detener el cambio automático cuando el usuario hace click de forma manual
    const stopAutoSlide = () => {
        clearInterval(autoSlide);
    };

    nextBtn.addEventListener('click', stopAutoSlide);
    prevBtn.addEventListener('click', stopAutoSlide);
});