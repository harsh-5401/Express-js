// import model
const fileuploadmodel=require("../model/fileuploadmodel");

// import cloudinary instance
const cloudinary=require("cloudinary").v2;

//local file upload handler function

async function fileupload(req,res) {
    try{ 

        // fetch file from request
        const file=req.files.file;
        console.log("files data " , file);

        // path to store file on your server
        // __dir=>current directory name here it is controller
        // date.now()  will become name of file we also need to add extension to file
        const findextension=file.name.split('.');
        const extension=findextension[findextension.length-1];
        console.log("dir name is " , __dirname);

        // let path= __dirname + "/files/" + Date.now() + `.${extension}`;
        let path= __dirname + "/../serverfiles/" + Date.now() + `.${extension}`;



        console.log("path" , path); 

        //  move file to server path

        file.mv(path , (error)=>{
            console.log(error);
        });
        

        res.json({
            success:true,
            message:"local file uploaded succesfully"
        })


    } catch(error){

        console.log(error);

    }
}



// function to check supported file types

function isfiletypesupported(type, supportedtypes){
    return supportedtypes.includes(type);

}



// function to upload file to cloudinary

async function uploadfiletocloudinary(file, foldername , quality){
    const options={
        folder:foldername,
        use_filename: true,
        
    };
    if(quality){
        options.quality=quality;
    }
    
    // set resouce type=auto else you will not able to upload video file
    options.resource_type="auto";
    // console.log("folder name=" , foldername);
    //upload file to cloudinary
    // tempFilePath=> path of temporary folder created on server before file is uploded to cloudinary
    return await cloudinary.uploader.upload(file.tempFilePath , options);
  

}



async function imageupload(req,res) {

    try{

        // fetch data 
        const{name, tags , email}=req.body;
        // console.log(name , tags, email);
        const file=req.files.imagefile;
        // console.log("filedetails =>" ,file);

        // validation file type supported or not

        const supportedtypes=["jpg" , "jpeg" , "png"];
        // get extension of file
        const findextension=file.name.split('.');
        const filetype=findextension[findextension.length-1];
        console.log("filetype =>" ,filetype);

        const filesupportvalue= isfiletypesupported(filetype , supportedtypes);

        if(!filesupportvalue){
            return res.status(400).json({
                success:false, 
                message:"file format not supported"
            });
        }

        // if file format is supported upload to cloudinary

        const response=await uploadfiletocloudinary(file, "harsh" );

        console.log("response =>" ,response);

        //save entry into databse
        const filedata=await fileuploadmodel.create({
            name,
            tags,
            email,
            imageurl:response.secure_url
        });

        // send resposne

        res.status(200).json({
            success:true,
            file:filedata,
            message:"image succesfully uploaded"
        });

    } catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:"something went wrong"
        })
    }

}



async function videoupload(req,res) {

    try{

        // fetch data 
        const{name, tags , email}=req.body;
        console.log(name , tags, email);
        const file=req.files.videofile;
        console.log("filedetails =>" ,file);

        // validation file type supported or not

        const supportedtypes=["mp3" , "mp4" , "mkv"];
        // get extension of file
        const findextension=file.name.split('.');
        const filetype=findextension[findextension.length-1];
        console.log("filetype =>" ,filetype);

        const filesupportvalue= isfiletypesupported(filetype , supportedtypes);

        if(!filesupportvalue){
            return res.status(400).json({
                success:false, 
                message:"file format not supported"
            });
        }

        // if file format is supported upload to cloudinary

        const response=await uploadfiletocloudinary(file, "harsh");

        console.log("response =>" ,response);

        //save entry into databse
        const filedata=await fileuploadmodel.create({
            name,
            tags,
            email,
            imageurl:response.secure_url
        });  

        // send resposne

        res.status(200).json({
            success:true,
            file:filedata, 
            message:"video uplodded succesfully"
        });

    } catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:"something went wrong"
        })
    }


}



async function imagereduceupload(req,res) {
    
    try{

        // fetch data 
        const{name, tags , email}=req.body;
        // console.log(name , tags, email);
        const file=req.files.imagefile;
        // console.log("filedetails =>" ,file);

        // validation file type supported or not

        const supportedtypes=["jpg" , "jpeg" , "png"];
        // get extension of file
        const findextension=file.name.split('.');
        const filetype=findextension[findextension.length-1];
        console.log("filetype =>" ,filetype);

        const filesupportvalue= isfiletypesupported(filetype , supportedtypes);

        if(!filesupportvalue){
            return res.status(400).json({
                success:false, 
                message:"file format not supported"
            });
        }

        // compress and upload if size is big




        // if file format is supported upload to cloudinary
        // send quality if you you want
        const response=await uploadfiletocloudinary(file, "harsh" , 50);

        console.log("response =>" ,response);

        //save entry into databse
        const filedata=await fileuploadmodel.create({
            name,
            tags,
            email,
            imageurl:response.secure_url
        });

        // send resposne

        res.status(200).json({
            success:true,
            file:filedata,
            message:"image succesfully uploaded"
        });

    } catch(error){
        console.error(error);
        res.status(400).json({
            success:false,
            message:"something went wrong"
        })
    }

}


module.exports={fileupload , imageupload , videoupload , imagereduceupload};
