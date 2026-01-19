import express from "express";
import cookieParser from "cookie-parser";
import __dirname from "./utils.js";
import usersRouter from "./routers/users.routes.js";
import { mongoConnect } from "./config/database.js";

const app = express();

// MIDDLEWARES PARA TODA LA APP
// LOS MIDDLEWARES SIEMPRE CONVIENE EJECUTARLOS JUSTO ANTES DE LAS
// LINEAS QUE LO NECESITAN
// AQUÍ SON GLOBALES, PERO NOTEN COMO DENTRO DEL ROUTER SE IMPLEMENTAN 
// EN LINEAS INTERMEDIAS EN LUGAR DEL PRINCIPIO DEL ARCHIVO
app.use(express.static(__dirname + "/public"));
app.use(cookieParser());

app.use("/api/users", usersRouter);

app.listen(3000, ()=> {
    console.log("servidor escuchando en el puerto 3000");
    mongoConnect().then(()=> console.log("conectado a la DB"))
});