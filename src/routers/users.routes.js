import { Router, json, urlencoded } from "express";
import { userModel } from "../models/userModel.js";
import { hashPassword } from "../utils.js";
import passport from "passport";

const router = Router();

router.get("/", async (req, res) => {
    const users = await userModel.find({});
    res.json(users);
});

router.use(json(), urlencoded({ extended: false }));

router.post("/", passport.authenticate("register", { failureRedirect: "/register-failed", successRedirect: "/login" }));

// VAMOS A CONSIDERAR QUE ESTOS ENDPOINTS NO LOS VA A MANEJAR EL USUARIO,
// ES DECIR, NO SON LOS ENDPOINTS QUE SE VAN A USAR EN EL FRONTEND
// SON ENDPOINTS PARA QUE UN ADMIN GESTIONE LOS USUARIOS
router.put("/:email", async (req, res) => {
    const { email } = req.params;
    const update = req.body;
    const updatedUser = await userModel.updateOne({ email }, update);
    res.json(updatedUser);
});

router.delete("/:email", async (req, res) => {
    const { email } = req.params;
    const deletedUser = await userModel.deleteOne({ email });

    res.json(deletedUser);
});

export default router;