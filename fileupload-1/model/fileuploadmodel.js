const mongoose=require("mongoose");

const nodemailer=require("nodemailer");

const fileuploadschema=mongoose.Schema(
    {
        name:{
            type:String,
            required:true,

        },
        imageurl:{
            type:String,
            required:true,
            
        },
        tags:{
            type:String,
            required:true,
            
        },
        email:{
            type:String,
            required:true,
            
        }
    }
);


// post middleware as we want to send mail after entry in db

fileuploadschema.post("save" , async function(doc){
    try{
        // same entry created in your database is referred to as your doc
        console.log("doc=" , doc);

        // creat transporter

        // TODO: shfit this transporter code in config folder
        const transporter=nodemailer.createTransport({
            // which server is used to send mail
            host:process.env.MAIL_HOST,
            auth:{
                // user id
                user:process.env.MAIL_USER,
                // password
                pass:process.env.MAIL_PASSWORD
            }
             
        });

        // send mail

        let info=await transporter.sendMail({
            from:`Harsh`,
            to: doc.email,
            subject: "NEW FILE UPLOADED ON CLOUDINARY",
            // subject
            html:`<h2>hello guys</h2> <p>file uploded succeafully <a href="${doc.imageurl}">click to check image</a> </p>`
        });

        console.log("info=" , info);


    } catch(error){
        console.log(error);
    }
})

module.exports=mongoose.model("fileuploadmodel" , fileuploadschema);