import { Router } from "express";
import { validateJwtSession, validateSession } from "../middlewares/session.middlewares.js";
import passport from "passport";
import { customPassportCall } from "../utils.js";

const router = Router();

router.get("/login", async (req, res) => {
    res.render("login");
});

router.get("/register", async (req, res) => {
    res.render("register");
});

router.get("/failed-register", async (req, res) => {
    res.send("el registro falló, intente de nuevo")
});

// --- ESTRATEGIA CON SESSIONS ---
router.use(validateSession); // O el middleware que prefieras para sesiones

// --- ESTRATEGIA CON JWT ---
// router.use(customPassportCall("jwt"));

router.get("/profile", async (req, res) => {
    res.render("profile", {
        user: req.user || req.session.user
    });
});

router.use((req, res)=>{
    res.status(404).send("no se encuentra la página")
});
export default router;