import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { userModel } from "../models/userModel.js";
import { hashPassword, verifyPassword } from "../utils.js";

function initializePassport() {

    passport.use("register",
        new LocalStrategy({
            passReqToCallback: true,
            usernameField: "email",
            passwordField: "password",
            session: true
        },
            async (req, email, password, done) => {
                try {
                    const {email, password} = req.body;
                    const user = await userModel.findOne({ email });
                    if (user) {
                        console.log("ya existe una cuenta para ese mail");
                        done(null, false);
                    }
                    const hashedPassword = hashPassword(password);
                    const newUser = await userModel.create({email, password: hashedPassword});
                    return done(null, newUser);
                } catch (error) {
                    done(error.message);
                }
            })
    )

    passport.serializeUser((user, done) => {
        done(null, user._id);
    });

    passport.deserializeUser(async (id, done) =>{
        const user = await userModel.findById(id);
        done(null, user);
    });
}

export default initializePassport;