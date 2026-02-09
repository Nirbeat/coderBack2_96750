import { Router } from "express";
import { validateJwtSession, validateSession } from "../middlewares/session.middlewares.js";

const router = Router();

router.get("/login",async (req, res)=> {
    res.render("login");
});

router.get("/register", async (req, res) => {
    res.render("register");
});

router.get("/failed-register", async (req, res) =>{
    res.send("el registro falló, intente de nuevo")
});

router.use(validateSession);
// router.use(validateJwtSession);

router.get("/profile", async (req, res)=> {
    res.render("profile",{
        user: req.user
    });
});

export default router;