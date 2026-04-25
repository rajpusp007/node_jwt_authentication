const mongoose = require('mongoose');
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const dbConnect = async () => {
  try {
  const connect = await mongoose.connect(process.env.CONNECTION_STRING);
  //const connect = await mongoose.connect(process.env.CONNECTION_STRING_LOCAL);
  
  console.log(`Database connected: ${connect.connection.host}, ${connect.connection.name}`);
  if(!process.env.CONNECTION_STRING_LOCAL)
  {
    throw new Error("CONNECTION_STRING_LOCAL is not defined in .env");
  }
} catch(err){
  console.log(err);
  process.exit(1);
}
};

module.exports = dbConnect;