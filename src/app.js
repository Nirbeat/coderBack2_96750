import express from "express";
import __dirname from "./utils.js";
import handlebars from "express-handlebars";
import cookieParser from "cookie-parser";

import usersRouter from "./routers/users.routes.js";
import sessionsRouter from "./routers/sessions.routes.js"
import viewsRouter from "./routers/views.routes.js"

import { mongoConnect } from "./config/database.js";

import session from "express-session";
import MongoStore from "connect-mongo";

import passport from "passport";
import initializePassport from "./config/passport.js";

const app = express();
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", __dirname + "/views");

app.use(express.static(__dirname + "/public"));

app.use(cookieParser());

initializePassport();
app.use(passport.initialize());

// MOMENTANEAMENTE VAMOS A DEJAR EL MANEJO DE SESIONES CON MONGO
app.use(session({
    cookie: {
        maxAge: 3600000,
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

app.use(passport.session());

app.use("/api/sessions", sessionsRouter);
app.use("/api/users", usersRouter);
app.use("/", viewsRouter);

app.listen(3000, () => {
    console.log("servidor escuchando en el puerto 3000");
    mongoConnect().then(() => console.log("conectado a la DB"))
});