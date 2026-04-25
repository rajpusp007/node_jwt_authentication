const authorizedRoles = (...allowedRoles) =>{
  return(req, resp, next) =>{
    if(!allowedRoles.includes(req.user.role)) {
      return resp.status(403).json({ message: "Access denied"});
    }
    next();
  };
};


module.exports = authorizedRoles;