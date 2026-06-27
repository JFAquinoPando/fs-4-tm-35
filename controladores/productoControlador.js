export const listado = [  ]

export const listar = (peticion, respuesta) => {
    respuesta.send(listado)
}

export const agregar = (peticion, respuesta) => {
    listado.push("Notebook")
    listado.push("Teclado mecánico")
    respuesta.send({
        "respuesta": "Productos agregados"
    })
}