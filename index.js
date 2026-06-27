import { app } from "./app.js";

process.loadEnvFile()

const {PUERTO} = process.env
app.listen(PUERTO,() =>{
    console.log(`Hola, escuchando esto desde el puerto ${PUERTO}, http://localhost:${PUERTO}`);
    
})