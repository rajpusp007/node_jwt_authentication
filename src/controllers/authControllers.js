const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const register = async (req, resp) =>{
  try {
  const { username, password, role} = req.body;
const hashedPassword= await bcrypt.hash(password, 10);

const newUser = new User({ username, password: hashedPassword, role});
await newUser.save();
resp.status(201).json({ message: `User registered with username ${username}`});
} catch(err){
  resp.status(500).json({ message: "something went wrong"});
}
};

const login = async (req, resp) => {
  try{

  
const { username, password} = req.body;
const user = await User.findOne({ username });
if(!user){
return resp.status(404).json({ message: `User with username ${username} not found`});
}
const isMatch = await bcrypt.compare(password, user.password);
if(!isMatch){
  return resp.status(400).json({ message: "invalid credential"});
}
const token = jwt.sign(
  {id:user._id, role: user.role}, process.env.JWT_SECRET,{expiresIn: "1hr"});

  resp.status(200).json({token});
} catch(err){
  resp.status(500).json({ message: "something went wrong"});
}
};

module.exports = {
  register,
  login,

};