export const listado = [ "Dante", "Gisselle", "Osvaldo", "Gabriel" ]

export const mostrarLista = (peticion, respuesta) => {
    respuesta.send(listado)
}

export const agregarUsuario = (peticion, respuesta) => {
    listado.push("Humberto")
    listado.push("Junior")
    respuesta.send({
        "respuesta": "Usuarios agregados"
    })
}