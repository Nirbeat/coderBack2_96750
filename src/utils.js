import { dirname } from "path";
import { fileURLToPath } from "url";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(filePath);

export default __dirname;

// CREAR FUNCIONES DE JWT
export function generateToken(user) {
    return jwt.sign(user, "soyelsecretodejwt");
}

export function validateToken(token, secret) {
    return jwt.verify(token, secret);
}

// CREAR FUNCIONES DE HASH

export function hashPassword(password) {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10))
}

export function verifyPassword(password, hashedPassword) {
    return bcrypt.compareSync(password, hashedPassword);
}
