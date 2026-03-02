import { Router, json, urlencoded } from "express";
import passport from "passport";

const router = Router();

router.get("/current", async (req, res) => {
    res.send(req.user || req.session.user);
});

router.get("/github-login", passport.authenticate("github", { failureRedirect: "/login-failed", successRedirect: "/profile" }));

router.use(json(),urlencoded({ extended: false }));

router.post("/login", passport.authenticate("login", { failureRedirect: "/login-failed", successRedirect: "/profile" }));

router.post("/logout", async (req, res) => {
    req.session.destroy();
    res.clearCookie("connect.sid")
    // .send("Sesión finalizada");
    .json({message: "sesion finalizada"})
});

export default router;