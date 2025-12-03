// import model
const userschema=require("../model/userdata");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
require("dotenv").config();

async function login(req,res) {
    
    try{
        //data fetch
        const{email,password}=req.body;
        //validdation on email and password
        if(!email||!password){
            return res.status(400).json(
                {
                    success:false,
                    message:"please fill all details carefully"
                }
            )
        }

        // check if user and registred 

        let user=await userschema.findOne({email});
        //if not a registred user
        if(!user){
            return res.status(401).json(
                {
                    success:false,
                    message:"sign up first"
                }
            )
        }

        // creat payload for jwt token
        const payload={
            email:user.email, 
            id:user.id,
            role:user.role,

        }


        //verify password and generate jwt token
        if(await bcrypt.compare(password, user.password)) {
            //creaat jwt token
            let token=jwt.sign(payload,
                process.env.JWT_SECRET,
                {
                    expiresIn:"2hr",
                }
            );

            // why we need tto convert it into object =>h/w
            user=user.toObject();
            // insert token into user and make password hidden
            user.token=token;
            user.password=undefined;

            //creat cookie

            const options={
                //expire cookie after 3 days  values are in ms
                expires:new Date(Date.now()+ 3*24*60*60*1000),
                // httpOnly mean you cannot access cookie in client side
                httpOnly:true,

            }

            res.cookie("token" , token ,options).status(200).json(
                {
                    success:true,
                    token,
                    user,
                    message:"user logged in succesfully"
                }
            );

            // if we dont want cookie use below 81 to 88 line 

            // res.status(200).json(
            //     {
            //         success:true,
            //         token,
            //         user,
            //         message:"user logged in succesfully"
            //     }
            // );
             

        }
       
        else{
            // password do not match
            res.status(402).json(
                {
                    success:false,
                    message:"password do not match"
                }
            )
        }


    }

    catch(error){
        console.error(error);
        return res.status(500).json(
            {
                success:false,
                message:"login failure",
                message:error
            }
        );
    }
}




async function signup(req,res) {

    try{

        const{role,name,email,password}=req.body;
        //check if user requeest
        const existinguser=await userschema.findOne({email});
        // if email find
        if(existinguser){
            return res.status(500).json(
                {
                    success:false,
                    message:"user already exist"
                }
            )
        }

        // if email didnt find secure password and creat new user
        let hashedpassword;
        try{
            //need to pass two value in hash function
            // first is that value to be hashed i.e passowrd here and second 
            // is number of rounds.
            hashedpassword=await bcrypt.hash(password,10);
        }

        catch(errror){
            res.status(500).json(
                {
                    success:false,
                    message:"error in hashing password"
                }
            )
        }

        // creat user

        const user=await userschema.create({
            name,email,password:hashedpassword,role,
            // change password value to hashed password
        });

        res.status(200).json(
            {
                success:true,
                message:"user created succesfully"
            }
        );


    }

    catch(error){
        console.error(error);
        return res.status(500).json(
            {
                success:false,
                message:"user cannot be registred pls try again later",
                message:error
            }
        );

    }

}

module.exports={login,signup};
