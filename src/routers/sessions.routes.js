import { Router, json, urlencoded } from "express";
import { userModel } from "../models/userModel.js";

const router = Router();

router.get("/current", async(req, res)=> {
    res.send(req.session.user);
});

router.use(urlencoded({extended: false}));
router.use(json());

router.post("/login", async(req, res)=>{
    const {email, password} = req.body;

    const user = await userModel.findOne({email});
    if(user.password === password){
        req.session.user = user;
        res.redirect("/profile");
    }else{
        res.send("credenciales inválidas");
    }
});

// ESTE ENDPOINT NOS PERMITE ELIMINAR LA SESION
router.post("/logout", async (req, res)=> {
    req.session.destroy();
    res.clearCookie("connect.sid").send("sesion finalizada");
});

export default router;