import { Router, json, urlencoded } from "express";
import { userModel } from "../models/userModel.js";
import { generateToken, verifyPassword } from "../utils.js";
import passport from "passport";

const router = Router();

router.get("/current", async (req, res) => {
    res.send(req.user || req.session.user);
});

// --- ESTRATEGIA CON SESSIONS ---
router.get("/github-login", passport.authenticate("github", { failureRedirect: "/login-failed", successRedirect: "/profile" }));

// // --- ESTRATEGIA CON JWT ---
// router.get("/github-login", passport.authenticate("github", { failureRedirect: "/login-failed", session: false }), (req, res) => {
//     const token = generateToken(req.user);
//     res.cookie("jwt", token, { httpOnly: true, maxAge: 10000 }).redirect("/profile");
// });

router.use(urlencoded({ extended: false }));
router.use(json());

// --- ESTRATEGIA CON SESSIONS ---
router.post("/login", passport.authenticate("login", { failureRedirect: "/login-failed", successRedirect: "/profile" }));

// --- ESTRATEGIA CON JWT ---
// router.post("/login", async (req, res) => {
//     const { email, password } = req.body;
//     try {
//         const user = await userModel.findOne({ email }).lean();
//         if (!user) return res.status(401).send("Usuario no encontrado");

//         if (verifyPassword(password, user.password)) {
//             const token = generateToken(user);
//             res.cookie("jwt", token, { httpOnly: true, maxAge: 10000 }).redirect("/profile");
//         } else {
//             res.status(401).send("Credenciales inválidas");
//         }
//     } catch (error) {
//         res.status(500).send("Error en el servidor");
//     }
// });

// ESTE ENDPOINT NOS PERMITE ELIMINAR LA SESION
router.post("/logout", async (req, res) => {
    // --- ESTRATEGIA CON SESSIONS ---
    req.session.destroy();
    res.clearCookie("connect.sid").send("Sesión finalizada");

    // // --- ESTRATEGIA CON JWT ---
    // req.user = null;
    // res.clearCookie("jwt").send("Sesión finalizada");
});

export default router;