//this middleware is used for generating jwt tokens and verifying jwt tokens

const jwt=require("jsonwebtoken");
const tokenBlackListModel=require("../models/tokenBlackList.model")

//generate JWT token:
//token needs payload i.e userData that's why it takes parameter as user data or anyname
const generateToken=(payLoad)=>{
//here payLoad is usually userData

  return jwt.sign(payLoad, process.env.JWT_SECRET_KEY, { expiresIn: "3d" }); 
  //now generate token and check its expiry in jwt.io
  //Note make sure the payload i.e userData here in this case is object and if not object then do like this
  //return jwt.sign({userData},process.env.JWT_SECRET_KEY,{expiresIn:30000})
}

//this middleware is used to get which user is currently logged in
//initially was used with '/get-me' route inside 'auth.routes.js' file

async function authUser(req, res, next) {
  const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token not provided.",
    });
  } 

  //checking is the provided token blacklisted because if the token is blacklisted then it's not valid
  //as token gets blacklisted when user logs out
  const isBlackListed=await tokenBlackListModel.findOne({
    token:token
  });
  if(isBlackListed){
    return res.status(401).json({
      message:"Unauthorized access, token is invalid"
    })
  }

  //token is present, verifying the token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    // console.log("decoded:",decoded)
    req.user=decoded;

    /** decoded data is like this
     * decoded: {
        userId: '6...............1c1',
        iat: 1795933429,
        exp: 1796192629
      }
     */

    next()
  } catch (err) {
    return res.status(401).json({
      message: "Invalid token.",
    });
  }
}


module.exports={generateToken,authUser}