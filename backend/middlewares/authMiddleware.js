const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET;

const authMiddleware = (req,res,next)=>{
  const authHeader =req.header["authorization"];
  const token = authHeader && authHeader.splite(" ")[1];
  if(!token){
    return res.status(404).json({message:"No tokens provided"});
  }
  try{
    const decoded =jwt.verify(token,JWT_SECRET);
    req.user=decoded;
    next()
  }catch(error){
     return res.status(401).json({message:"Invalid or expire token"})
  }
}

export default authMiddleware;