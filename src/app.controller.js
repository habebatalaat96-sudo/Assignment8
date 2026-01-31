import express from "express"
 
import { databaseConnection } from "./database/connection.js"
import {Book} from './database/model/book.model.js'
// import { Author } from "./database/model/author.model.js"
import { Logs } from "./database/model/logs.model.js"

import bookRouter from './modules/books/book.controller.js'

import authorRouter from './modules/authors/author.controller.js'
import logsRouter from './modules/logs/logs.controller.js'


export const bootstrap = async ()=>{


    const app = express()
    await databaseConnection()

    app.use(express.json())

    app.use('/books' , bookRouter)
    app.use('/authors' , authorRouter)
    app.use('/logs' , logsRouter)

    app.listen(3000 , ()=>{
        console.log("server is running");
        
    })
}