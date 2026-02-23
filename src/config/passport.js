import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GitHubStrategy } from "passport-github2";
import { cookieExtractor } from "../utils.js";
import { ExtractJwt, Strategy as JWTStrategy } from "passport-jwt";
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
                    // HICE UN CAMBIO EN EL FRONT PARA MOSTRAR LA UTILIDAD DE
                    // passReqToCallback Y GUARDAR MAS CAMPOS DE FORMULARIO
                    const user = req.body;
                    const userExists = await userModel.findOne({ email });
                    if (userExists) {
                        console.log("ya existe una cuenta para ese mail");
                        return done(null, false);
                    }
                    const hashedPassword = hashPassword(password);
                    const newUser = await userModel.create({ ...user, password: hashedPassword });
                    return done(null, newUser);
                } catch (error) {
                    return done(error.message);
                }
            })
    )
    passport.use("login",
        new LocalStrategy({
            usernameField: "email",
            passwordField: "password",
            session: true
        },
            async (email, password, done) => {
                try {
                    const user = await userModel.findOne({ email }).lean();
                    if (!user) {
                        return done(null, false);
                    }
                    if (verifyPassword(password, user.password)) {
                        return done(null, user);
                    } else {
                        return done(new Error("las credenciales no coinciden"), false);
                    }
                } catch (error) {
                    return done(error.message);
                }
            })
    )

    passport.use("github", new GitHubStrategy({
        clientID: "Ov23liocW2moVwr1yeAb",
        clientSecret: "240ca509dde37339a2c29d75288748bc544fbb7d",
        callbackURL: "http://localhost:3000/api/sessions/github-login"
    },
        async (accessToken, refreshToken, profile, done) => {
            const { _json } = profile;
            const user = await userModel.findOne({ email: profile._json.id }).lean();
            if (!user) {
                const newUser = await userModel.create({
                    first_name: _json.login,
                    email: _json.id,
                    password: "1"
                })
                return done(null, newUser.toJSON());
            } else {
                return done(null, user);
            }
        }
    ))

    passport.use("jwt", new JWTStrategy({
        jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
        secretOrKey: "soyelsecretodejwt"
    }, async (payload, done) => {
        try {
            return done(null, payload);
        } catch (error) {
            return done(error);
        }
    }))
    // ESTAS FUNCIONES QUE SIGUEN SE USAN SOLO CUANDO SE MANEJA SESSION
    // SI SE USA JWT NO VAN A APORTAR NADA
    passport.serializeUser((user, done) => {
        return done(null, user._id);
    });
    passport.deserializeUser(async (id, done) => {
        const user = await userModel.findById(id).lean();
        return done(null, user);
    });
}

export default initializePassport;