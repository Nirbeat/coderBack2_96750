import { dirname } from "path";
import { fileURLToPath } from "url";
import bcrypt from "bcrypt";

const filePath = fileURLToPath(import.meta.url);
const __dirname = dirname(filePath);

export default __dirname;

// CREAR FUNCIONES DE HASH
function hashPassword(){

}

function validatePassword(){

}

// CREAR FUNCIONES DE JWT
function generateToken(){

}

function validateToken(){
    
}