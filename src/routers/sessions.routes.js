import { Router, json, urlencoded } from "express";
import { userModel } from "../models/userModel.js";
import { generateToken } from "../utils.js";

const router = Router();

router.get("/current", async(req, res)=> {
    res.send(req.session.user);
});

router.use(urlencoded({extended: false}));
router.use(json());

router.post("/login", async(req, res)=>{
    const {email, password} = req.body;

    const user = await userModel.findOne({email}).lean();
    if(user.password === password){
        // req.session.user = user;
        const token = generateToken(user);
        res.cookie("jwt", token, {httpOnly: true, maxAge: 10000}).redirect("/profile");
    }else{
        res.send("credenciales inválidas");
    }
});

// ESTE ENDPOINT NOS PERMITE ELIMINAR LA SESION
router.post("/logout", async (req, res)=> {
    // req.session.destroy();
    // res.clearCookie("connect.sid").send("sesion finalizada");
    req.user = null;
    res.clearCookie("jwt").send("sesion finalizada");
});

export default router;