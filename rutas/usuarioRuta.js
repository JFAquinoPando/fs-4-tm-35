import { Router } from "express";
import { agregarUsuario, listado, mostrarLista } from "../controladores/usuarioControlador.js";

export const ruta = Router()

ruta.get("/", mostrarLista)

ruta.post("/", agregarUsuario)