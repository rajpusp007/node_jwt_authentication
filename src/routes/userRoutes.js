const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const authorizedRoles = require("../middlewares/roleMiddleware");
const router = express.Router();

//Only admin can access
router.get("/admin", verifyToken, authorizedRoles("admin"), (req, resp)=>{
  resp.json({ message: "Welcome admin"});
});

//Both admin and manager can access this router
router.get("/manager", verifyToken, authorizedRoles("admin","manager"),(req, resp) => {
  resp.json({ message: "Welcome Manager"});
});

//All can access this router
router.get("/user", verifyToken, authorizedRoles("admin","manager", "user"), (req, resp) =>{
  resp.json({ message: "Welcome User"});
});

module.exports = router;