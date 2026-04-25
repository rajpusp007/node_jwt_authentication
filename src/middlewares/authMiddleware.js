const jwt = require('jsonwebtoken');


const verifyToken = (req, resp, next)=>{
let token;
let authHeader = req.headers.Authorization || req.headers.authorization;
if(authHeader && authHeader.startsWith("Bearer")){
  token = authHeader.split(" ")[1];

  if(!token){
    return resp.status(401).json({ message: "No token, authorization denied"});
    }
    try {
      const decode = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decode;
      console.log("the decoded user is : ", req.user);
      next();
    } catch(err){
      resp.status(400).json({ message: "Token is not valid"});
    }
} else {
  return resp.status(401).json({ message: "No token, authorization denied"});
}
};

module.exports = verifyToken;