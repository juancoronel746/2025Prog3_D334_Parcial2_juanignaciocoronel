import express from "express";
const app = express(); 

// 1. Primero importás environments para que ejecute el dotenv.config() que arreglamos recién
import environments from "./src/api/config/environments.js"; 
const PORT = environments.port;

// 2. RECIÉN ACÁ importás las rutas (así cuando db.js se ejecute, process.env ya tiene los datos)
import cors from "cors";
import { loggerUrl, saluditos } from "./src/api/middlewares/middlewares.js";
import { productRoutes } from "./src/api/router/index.js"; 




/*====================
    Middlewares
====================*/
app.use(cors()); //Middleware CORS basico que permite todas las solicitudes
app.use(express.json()); // Middleware que transforma el JSON de las peticiones POST y PUT a objetos JS
app.use(loggerUrl);

// Middleware saluditos, saluda entre la peticion req y la respuesta
// app.use(saluditos);



/*==================
    Rutas
==================*/
// Endpoint que no devuelve ninguna respuesta y queda la llamada colgada y la conexion sin terminar
app.get("/test", (req, res) => {
    console.log("Este endpoint no ofrece ninguna respuesta y se queda aca trabado...");
});

app.use("/api/products", productRoutes);
// app.use("/api/users", rutasUsuarios);




app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`);
});
