const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Access Denied: Role (${req.user.role}) cannot perform this action`
            });
        }
        next();
    };
};

module.exports = { authorizeRoles };