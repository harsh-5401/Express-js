// authentication , isStudnet, isadmin 

const jwt=require("jsonwebtoken");
require("dotenv").config();

function authentication(req,res,next) {
    try{
        //extract jwt token
       // pending:other pays to fetech token
        const token=req.body.token;
        // console.log(token);         
        // const tokenfromcookies=req.cokkies.token;
        // check if token avalibale or not 
        if(!token){
            return res.status(401).json(
                {
                    success:false,
                    message:"token not avaliable"
                }
            )
        }

        // verify the token using verify method in jwt libraray
        try{
            // we need to pass token and secreat key to decode

            const payload=jwt.verify(token,process.env.JWT_SECRET);
            console.log(payload);
            // add this payload/data to request to user 
            req.user=payload;
            console.log("printing req");
            // analyse request we can see user object in request and in user object we can see all payload data  
            //which we have created while creating token.
            console.log(req);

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
                // message:error,
            }
        )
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