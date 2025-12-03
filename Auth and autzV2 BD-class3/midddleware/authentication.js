// authentication , isStudnet, isadmin 

const jwt=require("jsonwebtoken");
require("dotenv").config();

function authentication(req,res,next) {
    try{
        //extract jwt token

        // printing data 
        console.log("cookie" , req.cookies.token);
        console.log("body" , req.body.token);
        console.log("header" , req.header("Authorization"));

        const token=req.body.token ||  req.cookies.token || req.header("Authorization").replace("Bearer " , "");
        // const token=req.cookies.token;
        // //fetching token from cookie if cookie is present
        // const tokenfromcookies=req.cookies.token;
        // //get token from header
        // const tokenfromheader=req.header("Authorization").replace("Bearer " , "");
        //check if token avalibale or not 

        if(!token){
            return res.status(401).json(
                {
                    success:false,
                    message:"token not avaliable"
                }
            )
        }

       
        try{
             // verify the token using verify method in jwt libraray
            // we need to pass token and secreat key to decode

            const payload=jwt.verify(token,process.env.JWT_SECRET);
            console.log("printing payload");
            console.log(payload);
            // add this payload/data to request to user 
            req.user=payload;
            console.log("printing req");
            // analyse request we can see user object in request and in user object we can see all payload data  
            //which we have created while creating token.
            // console.log(req);

        } catch(error) {
            res.status(401).json(
                {
                    success:false,
                    message:"token is invalid"
                }
            )
        }

        next();
        

    } catch(error){
        return res.status(401).json(
            {
                success:false,
                message:"something went wrong while verifying token",
                
            }
        );
    }
}  





function isStudent(req,res,next){
    try{
        if(req.user.role!=="student"){
            return res.status(401).json(
                {
                    success:false,
                    message:"this is protected routes for student and you are not a student"
                }
            );
       }

        next();
        
    } catch(error){
        return res.status(401).json(
            {
                success:false,
                message:"user role is not matching"
            }
        );

    }
    
}





function isadmin(req,res,next){
    try{
        if(req.user.role!=="admin"){
            return res.status(401).json(
                {
                    success:false,
                    message:"this is protected routes for admin and you are not a admin"
                }
            );
       }
       
        next();
        
    } catch(error){
        return res.status(401).json(
            {
                success:false,
                message:"user role is not matching"
            }
        );

    }
    
}

module.exports={authentication,isStudent,isadmin};