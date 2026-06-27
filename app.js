import express from "express";
import cors from "cors";
import path from "path";
import { ruta } from "./rutas/usuarioRuta.js";
import { rutaProducto } from "./rutas/productoRuta.js";


export const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cors())


app.get("/", () => {
    console.log("Hola");
})

app.use("/usuario", ruta)
app.use("/producto", rutaProducto)
/* app.get("/usuario", mostrarLista)

app.post("/usuario", agregarUsuario) */

