import { Router } from "express";
import { listar,agregar } from "../controladores/productoControlador.js";

export const rutaProducto = Router()

rutaProducto.get("/", listar)
rutaProducto.post("/", agregar)