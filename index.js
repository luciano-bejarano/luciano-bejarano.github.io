    // Efecto de zoom en las secciones
    document.addEventListener('DOMContentLoaded', function() {
        // Crear overlay para el zoom
        const zoomOverlay = document.createElement('div');
        zoomOverlay.className = 'zoom-overlay';
        document.body.appendChild(zoomOverlay);
        
        // Obtener todas las secciones excepto las de navegación
        const sections = document.querySelectorAll('section:not(.navegación)');
        let activeSection = null;
        
        // Agregar event listeners a cada sección
        sections.forEach(section => {
            section.addEventListener('click', function(e) {
                // Evitar zoom si se hace clic en un enlace
                if (e.target.tagName === 'A' || e.target.closest('a')) {
                    return;
                }
                
                // Si ya hay una sección en zoom, cerrarla
                if (activeSection) {
                    activeSection.classList.remove('zoom-active');
                    zoomOverlay.classList.remove('active');
                    activeSection = null;
                    return;
                }
                
                // Activar zoom en esta sección
                activeSection = this;
                this.classList.add('zoom-active');
                zoomOverlay.classList.add('active');
                
                // Scroll a la sección activa
                this.scrollIntoView({ behavior: 'smooth', block: 'center' });
            });
            
            // Hacer las secciones enfocables para accesibilidad
            section.setAttribute('tabindex', '0');
            
            // Permitir activar zoom con teclado
            section.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.click();
                }
            });
        });
        
        // Cerrar zoom al hacer clic en el overlay
        zoomOverlay.addEventListener('click', function() {
            if (activeSection) {
                activeSection.classList.remove('zoom-active');
                this.classList.remove('active');
                activeSection = null;
            }
        });
        
        // Cerrar zoom con tecla Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && activeSection) {
                activeSection.classList.remove('zoom-active');
                zoomOverlay.classList.remove('active');
                activeSection = null;
            }
        });
        
        // Asegurar que los enlaces dentro de las secciones funcionen correctamente
        document.querySelectorAll('section a').forEach(link => {
            link.addEventListener('click', function(e) {
                e.stopPropagation(); // Evitar que el clic se propague a la sección
            });
        });
    });
