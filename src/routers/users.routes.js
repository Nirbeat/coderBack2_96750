import { Router, json, urlencoded } from "express";
import { userModel } from "../models/userModel.js";
import { hashPassword } from "../utils.js";
import passport from "passport";

const router = Router();

router.get("/", async (req, res) => {
    const users = await userModel.find({});
    res.json(users);
});

router.use(json(), urlencoded({extended:false}));

router.post("/", passport.authenticate("register", {failureRedirect: "/register-failed", successRedirect: "/login"})
, async (req, res) => {
    // // APLICAR ACA HASHEO DE PASSWORD O DIRECTO EN EL MODEL CON UN PRE SAVE
    // const user = req.body;
    // user.password = hashPassword(user.password);
    // await userModel.create(user);
    // res.redirect("/login");
});

router.put("/", async (req, res) => {
    // TENIENDO LAS SESIONES NO HARIA FALTA EXTRAER DE QUERY O PARAM LA DATA
    // SIEMPRE VA A DEPENDER DEL OBJETIVO DEL ENDPOINT: SI LO MANEJA EL USUARIO
    // O SI ES PARA QUE UN ADMIN GESTIONE LOS USUARIOS
    const {email} = req.query;
    const update = req.body;
    const updatedUser = await userModel.updateOne({email}, update);
    res.json(updatedUser);
});

router.delete("/", async (req, res) => {
    // TENIENDO LAS SESIONES NO HARIA FALTA EXTRAER DE QUERY O PARAM LA DATA
    // SIEMPRE VA A DEPENDER DEL OBJETIVO DEL ENDPOINT: SI LO MANEJA EL USUARIO
    // O SI ES PARA QUE UN ADMIN GESTIONE LOS USUARIOS
    const {email} = req.body;
    const deletedUser = await userModel.deleteOne({email});

    res.json(deletedUser);
});

export default router;