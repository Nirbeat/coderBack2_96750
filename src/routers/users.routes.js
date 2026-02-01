import { Router, json } from "express";
import { userModel } from "../models/userModel.js";

const router = Router();

router.get("/", async (req, res) => {
    const users = await userModel.find({});
    res.json(users);
});

router.use(json());

router.post("/", async (req, res) => {
    const user = req.body;
    const newUser =  await userModel.create(user);
    res.json(newUser);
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