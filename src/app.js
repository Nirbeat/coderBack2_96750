import express from "express";
import __dirname from "./utils.js";
// npm install cookie-parser
import cookieParser from "cookie-parser";
import usersRouter from "./routers/users.routes.js";
import sessionsRouter from "./routers/sessions.routes.js"
import viewsRouter from "./routers/views.routes.js"
// IMPORTAR SESSION
import session from "express-session";
import { mongoConnect } from "./config/database.js";
// import FileStore from "session-file-store";
import MongoStore from "connect-mongo";

import handlebars from "express-handlebars";


const app = express();
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));
// SIN COOKIE-PARSER, EL SERVIDOR NO LEE LAS COOKIES QUE LE LLEGAN
app.use(cookieParser());

// USAR SESSION
// const fileStore = FileStore(session);

// app.use(session({
//     cookie:{
//         maxAge: 30000,
//         httpOnly: true
//     },
//     store: new fileStore({
//         path: "./sessions",
//         ttl: 60,
//         reapInterval:70
//     }),
//     secret: "soyelsecretopoderosodelacookie",
//     resave: false,
//     saveUninitialized: false
// }));

app.use(session({
    cookie:{
        maxAge: 30000,
        httpOnly: true
    },
    store: MongoStore.create({
        mongoUrl: "mongodb://localhost:27017/96750",
        ttl: 60,
        autoRemove: "interval",
        autoRemoveInterval: 70
    }),
    secret: "soyelsecretopoderosodelacookie",
    resave: false,
    saveUninitialized: false
}));

app.use("/", viewsRouter);
app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);

// // CREAREMOS DOS ENDPOINTS, UNO PARA SETEAR UNA COOKIE Y OTRO PARA 
// // LEERLA
// app.get("/get-cookie", async(req, res)=> {
//     const cookie = req.cookies.prueba
//     res.send("el valor de la cookie pedida es " + cookie)
// });

// app.post("/set-cookie", async(req, res)=> {
//     res
//     .cookie("prueba", "valor")
//     .send("cookie adjuntada");
// });

app.listen(3000, ()=> {
    console.log("servidor escuchando en el puerto 3000");
    mongoConnect().then(()=> console.log("conectado a la DB"))
});