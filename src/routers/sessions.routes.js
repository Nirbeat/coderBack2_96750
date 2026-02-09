import { Router, json, urlencoded } from "express";
import { userModel } from "../models/userModel.js";
import { generateToken } from "../utils.js";
import passport from "passport";

const router = Router();

router.get("/current", async(req, res)=> {
    res.send(req.session.user);
});

router.get("/github-login", passport.authenticate("github", {failureRedirect: "/login-failed", successRedirect: "/profile", session:true}))

router.use(urlencoded({extended: false}));
router.use(json());

router.post("/login", passport.authenticate("login", {failureRedirect: "/login-failed", successRedirect: "/profile", session:true}),
async(req, res) => {
    console.log(req.user)
    req.session.user = req.user;
}
    // ,async(req, res)=>{
    // const {email, password} = req.body;

    // const user = await userModel.findOne({email}).lean();
    // if(user.password === password){
    //     console.log(user)
    //     req.session.user = user;
    //     // const token = generateToken(user);
    //     res
    //     // .cookie("jwt", token, {httpOnly: true, maxAge: 10000})
    //     .redirect("/profile");
    // }else{
    //     res.send("credenciales inválidas");
    // }
// }
);

// ESTE ENDPOINT NOS PERMITE ELIMINAR LA SESION
router.post("/logout", async (req, res)=> {
    // ASI SERÍA CON SESSIONS
    // req.session.destroy();
    // res.clearCookie("connect.sid").send("sesion finalizada");
    
    // ASI SERIA CON JWT
    req.user = null;
    res.clearCookie("jwt").send("sesion finalizada");
});

export default router;