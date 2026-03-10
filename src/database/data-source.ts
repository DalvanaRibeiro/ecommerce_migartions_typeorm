import "reflect-metadata"
import { DataSource } from "typeorm"
import dotenv from "dotenv"

dotenv.config()

// A partir daqui trabalhamos com migrations 
export const AppDataSource = new DataSource({
    type: "mysql",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    // aqui pega todas as entidades dos arquivos dentro de src
    entities: ["src/entities/*.ts"],
    migrations: [__dirname +"/../migrations/*.{ts,js}"],
    synchronize: false,
    logging: false,
})