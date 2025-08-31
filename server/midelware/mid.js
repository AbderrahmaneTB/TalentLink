 import jwt from "jsonwebtoken";
 const verifyuser = (req, res, next) => 
{
  const token = req.cookies.token; 
  if (!token) {
    return res.status(401).json({ error: "You are not authenticated" });
  }

  jwt.verify(token, "jwt-secret-key-abdo", (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: "Invalid token" });
    }
    req.name = decoded.name;
    next();
  });
};

 export default verifyuser;