
// =====================================================
// DATACENTER - FUNCIONES DE NAVEGACIÓN
// Bootstrap 5.3.3
// =====================================================

// ELEMENTOS DEL MENÚ
const navegacion = document.getElementById("navegacion");

// OPCIONES DEL MENÚ
const enlaces = document.querySelectorAll(
    "#navegacion .nav-link"
);

// =====================================================
// CAMBIAR LA OPCIÓN ACTIVA DEL MENÚ
// =====================================================

enlaces.forEach(function (enlace) {

    enlace.addEventListener("click", function () {

        // Quitar la clase activo de todos los enlaces
        enlaces.forEach(function (elemento) {

            elemento.classList.remove("activo");
            elemento.removeAttribute("aria-current");

        });

        // Activar el enlace seleccionado
        this.classList.add("activo");

        // Indicar accesiblemente la página seleccionada
        this.setAttribute("aria-current", "page");

        // Cerrar el menú en dispositivos pequeños
        // Bootstrap administra el componente Collapse
        if (
            window.innerWidth < 992 &&
            navegacion.classList.contains("show")
        ) {

            const menuBootstrap = bootstrap.Collapse.getOrCreateInstance(
                navegacion,
                { toggle: false }
            );

            menuBootstrap.hide();

        }

    });

});
