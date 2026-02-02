export async function validateSession(req, res, next) {
    if (req.session && req.session.user) {
        next();
    }
    else {
        res.redirect("/login");
    }
}

// DESARROLLAR FUNCIONALIDADES DE JWT

