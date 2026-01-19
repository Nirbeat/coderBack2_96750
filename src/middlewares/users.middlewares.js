export function ejemploString(req, res, next){
    req.propiedad = "usuarios";
    next();
}