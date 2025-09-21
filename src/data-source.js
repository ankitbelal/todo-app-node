import dotenv from "dotenv"
dotenv.config()
import { DataSource, Migration } from 'typeorm';
import { Todo } from './entities/todo.js';
import {User} from './entities/User.js';
export const AppDataSource=new DataSource({
    type: process.env.DB_TYPE,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging:true,
    entities: [Todo,User],
    migrations:["./src/migrations/*.js"],
})