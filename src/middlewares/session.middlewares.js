export async function validateSession(req, res, next){
        if(req.session && req.session.user){
            next();
        }
        else{
            res.redirect("/login");
        }
    }

// ACA VA EL MIDDLEWARE DE VALIDACION DE JWT