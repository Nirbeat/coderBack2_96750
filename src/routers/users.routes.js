// ES BUENA PRÁCTICA, PARA CUALQUIER LENGUAJE, IMPORTAR SOLO LAS 
// FUNCIONALIDADES DE UN MÓDULO SI NO SE VA A USAR EL MÓDULO COMPLETO 
// O EN SU MAYORIA
// EN LENGUAJES INTERPRETADOS COMO JS O PYTHON NO HAY DIFERENCIA EN 
// CUANTO AL IMPACTO TÉCNICO Y COSTE DE PROCESAMIENTO, PERO SÍ QUE LO 
// HAY EN LENGUAJES COMPILADOS, ASÍ QUE ES MUY BUENA IDEA ACOSTUMBRARSE
// A ESTE TIPO DE IMPORTACIONES

import { Router, json } from "express";
import { userModel } from "../models/userModel.js";
// import { ejemploString } from "../middlewares/users.middlewares.js";
const router = Router();

// // EJEMPLO SOBRE COMO SE PUEDE SUAR UN MIDDLEARE PARA 
// // INYECTAR PROPIEDADES AL OBJETO REQ


// router.use(ejemploString)

// // ADEMÁS DE USAR EL METODO USE, SE PUEDE PASAR EL MIDDLEWARE 
// // EN LA CADENA DE CALLBACKS
// router.get("/",
// (req, res, next) => {
//     req.propiedad = "usuarios";
// // EL MÉTODO NEXT BÁSICAMENTE PASA TODA LA PETICIÓN
// // A LA SIGUIENTE FUNCIÓN
//     next();
// },
// (req, res) => {
//     const {propiedad} = req;
//     res.send(`aca iria todos los ${propiedad} de la base de datos`);
// });

router.get("/get-all", async (req, res) => {
    const users = await userModel.find({});
    res.json(users)
})

// ESTE MIDDLEWARE NATIVO DE EXPRESS PERMITE QUE SE RECIBA 
// FORMATO JSON MEDIANTE EL BODY, Y SE EJECUTA ACA PORQUE LAS PETICIONES
// GET NO NECESITAN PROCESAR JSON DESDE UN BODY
router.use(json());

// ENDPOINTS CON LA MISMA RUTA SE DIFERENCIAN MEDIANTE EL VERBO QUE 
// LAS INVOCA, NO ES NECESARIO AGREGAR SUBRUTAS INNECESARIAS
router.post("/", async (req, res) => {
    const user = req.body;
    const newUser =  await userModel.create(user);

    res.json(newUser);
});

// 
router.put("/", async (req, res) => {
    const {_id} = req.query;
    const update = req.body;
    const updatedUser = await userModel.updateOne({_id}, update);
    res.json(updatedUser);
});
router.delete("/", async (req, res) => {
    const {email} = req.body;
    const deletedUser = await userModel.deleteOne({email});

    res.json(deletedUser);
});

export default router;