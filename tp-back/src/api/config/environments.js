
import dotenv from "dotenv"; // <-- Corregido con 'o'

dotenv.config(); // <-- Esto inicializa las variables

export default {
    port: process.env.PORT || 3007,
    database: {
        host: process.env.DB_HOST || 'localhost',
        name: process.env.DB_NAME || 'tp_prog_3',
        user: process.env.DB_USER || 'root',
        // Si DB_PASSWORD no viene, aseguramos un string vacío explícito para MariaDB
        password: (process.env.DB_PASSWORD === undefined || process.env.DB_PASSWORD === "") ? "" : process.env.DB_PASSWORD
    }   
}