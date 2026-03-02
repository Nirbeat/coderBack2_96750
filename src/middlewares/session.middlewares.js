import { validateToken } from "../utils.js";
import { env } from "../config/env.js";

export async function validateSession(req, res, next) {
    // Si usas Passport con sesiones, el usuario está en req.user
    // Si lo guardas manualmente en req.session.user, revisamos ambos
    if ((req.session && req.session.user) || req.user) {
        next();
    }
    else {
        res.redirect("/login");
    }
}

export async function validateJwtSession(req, res, next) {

    if (req.cookies.jwt) {
        const user = validateToken(req.cookies.jwt, env.JWT_SECRET);
        req.user = user;
        next();
    } else {
        res.redirect("/login");
    }
}
