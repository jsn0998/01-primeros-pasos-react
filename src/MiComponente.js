// importar modulos de react / dependencias
import React, {Fragment}from "react";

// Funcion del componente
const MiComponente = () =>{

    const nombre = "Victor";
    let web = "victorroblesweb.es";
    let usuario = {
        nombre: "Victor",
        apellidos: "Robles",
        web: "victorroblesweb.es",
    }

    // console.log(usuario);
    return (
        <div>
            <h2>Componente creado</h2>
            <h3>Datos del usuario</h3>
            <ul>
                <li>Nombre <strong>{usuario.nombre}</strong></li>
                <li>Web <strong>{usuario.web}</strong></li>
                <li>Apellidos <strong>{usuario.apellidos}</strong></li>
            </ul>
            <p>Este es mi primer componente</p>
        </div>
    )
}

// Export
export default MiComponente;