const userModel = require("../model/user.model");

 const bcrypt = require("bcrypt");
 const Jwt = require("jsonwebtoken"); 


 /* ================= REGISTER ================= */
async function registerUser(req, res) {
  const { username, email, password, role } = req.body;

  const isUserAllreadyExist = await userModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAllreadyExist) {
    return res.status(409).json({
      message: "User Allready Exist",
    });
  }

   const hash = await bcrypt.hash(password,10);

  /* Create New User Model , if User is not Exist */
  const user = await userModel.create({
    username,
    email,
    password : hash,
    role,
  });

  const token = Jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
  );

  res.cookie("token", token);
  res.status(200).json({
    message: "User Resister Successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    },
  });
}

/* ================= LOGIN ================= */
async function loginUser(req,res) {
   const {username,email, password} = req.body;

   const user = await userModel.findOne({
    $or:
    [{username},
      {email}]  
  });

   if (!user) {
      return res.status(404).json({
        message: "Not found"
      });
    }

  // Compare Password
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password"
      });
    }
  
  
    // 3. Generate token
    const token = Jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET
    );

     res.cookie("token", token)

    // 4. Response
    res.status(200).json({
      message: "Login successful",
      
    
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

}


module.exports={registerUser, loginUser}
