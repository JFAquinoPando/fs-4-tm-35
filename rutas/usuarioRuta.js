import { Router } from "express";
import { agregarUsuario, listado, mostrarLista, paginaCrud } from "../controladores/usuarioControlador.js";

import { body, validationResult } from "express-validator";

const reglasDeValidacion = [
    body("nombre").trim().isLength({
        min: 2
    }).withMessage("La cantidad mínima de caracteres es de 2")
]

const validarDatos = (peticion, respuesta, siguienteFuncion) => {
    const errores = validationResult(peticion)

    // !true ----> false | !false ---> true | !"hola" --> false |
    // ![] --> true | ![1,2,3,5] --> !4 --> !true --> false

    if (!errores.isEmpty()) {
        return respuesta.send({"respuesta": "No se puede guardar usuario"})
    }
    siguienteFuncion()
}

export const ruta = Router()

ruta.get("/", mostrarLista)

ruta.post("/", reglasDeValidacion ,validarDatos, agregarUsuario)
ruta.get("/web", paginaCrud)