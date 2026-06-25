const CREDENCIALES_VALIDAS = [
    { usuario: "carlos.rojas", contrasena: "JS2026CR16" }
];


const btnIngresar       = document.getElementById("btnIngresar");
const contenedorErrores = document.getElementById("errores");


function mostrarErrores(errores) {
    if (errores.length === 0) {
        contenedorErrores.innerHTML = "";
        return;
    }
    contenedorErrores.innerHTML = `
        <ul>
            ${errores.map(e => `<li>${e}</li>`).join("")}
        </ul>
    `;
}


function validarCredenciales(usuario, contrasena) {
    return CREDENCIALES_VALIDAS.some(
        c => c.usuario === usuario && c.contrasena === contrasena
    );
}


btnIngresar.addEventListener("click", () => {

    const usuario   = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();

    let errores = [];


    if (usuario === "") {
        errores.push("El usuario es obligatorio.");
    }
    if (contrasena === "") {
        errores.push("La contraseña es obligatoria.");
    }

    if (errores.length > 0) {
        mostrarErrores(errores);
        return;
    }

    if (!validarCredenciales(usuario, contrasena)) {
        mostrarErrores(["Credenciales incorrectas. Intente nuevamente."]);
        return;
    }

    localStorage.setItem("sesion", JSON.stringify({ usuario, activa: true }));
    window.location.href = "formulario.html";
});
