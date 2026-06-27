import path from "path";
import { fileURLToPath } from "url";

export const listado = [ "Dante", "Gisselle", "Osvaldo", "Gabriel" ]

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const mostrarLista = (peticion, respuesta) => {
    respuesta.send(listado)
}

export const agregarUsuario = (peticion, respuesta) => {

    const { nombre } = peticion.body

    listado.push(nombre)
    respuesta.send({
        "respuesta": "Usuarios agregados"
    })
}

export const paginaCrud = (peticion, respuesta) => {
    const archivo = path.join(__dirname, "../vistas/userList.html")
    console.log(archivo)
    respuesta.sendFile(archivo)
}