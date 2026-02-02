import { Router } from "express";
import { validateSession } from "../middlewares/session.middlewares.js";

const router = Router();

router.get("/login",async (req, res)=> {
    res.render("login.handlebars");
});

router.use(validateSession);

router.get("/profile", async (req, res)=> {
    res.render("profile",{
        user: req.session.user
    });
});

export default router;