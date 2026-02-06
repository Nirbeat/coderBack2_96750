import { validateToken } from "../utils.js";

export async function validateSession(req, res, next) {
    if (req.session && req.session.user) {
        next();
    }
    else {
        res.redirect("/login");
    }
}

// DESARROLLAR FUNCIONALIDADES DE JWT
/**
 * 
 * @param {import("express").Request} req 
 * @param {*} res 
 * @param {*} next 
 */
export async function validateJwtSession(req, res, next) {

    if(req.cookies.jwt){
        const user = validateToken(req.cookies.jwt, "soyelsecretodejwt");
        req.user = user;
        next();
    }else{
        res.redirect("/login");
    }
}
