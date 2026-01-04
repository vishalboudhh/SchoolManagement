import multer from 'multer';
import path from 'path';
import fs from 'fs';


//ensure dir exist
const ensureDir = (dir) =>{
    if(!fs.existsSync(dir)){
        fs.mkdirSync(dir,{recursive:true});
    }
}

//Storage config
const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
        let uploadPath = "src/uploads/users";

        if(req.user?.role === 'student'){
            uploadPath = "src/uploads/students";
        }

        ensureDir(uploadPath);
        cb(null,uploadPath);
    },

    filename:(req,file,cb) => {
        const uniqueName = Date.now() + "-" + Math.round(Math.random()*1e9);
        cb(
            null,
            `${file.fieldname}-${uniqueName}${path.extname(file.originalname)}`
        )
    }
});

//file filter
const fileFilter =  (req,file,cb)=>{
    const allowedTypes = ["image/jpeg","image/png","image/jpg"];
    if(!allowedTypes.includes(file.mimetype)){
        return cb(new Error("Only images allowed"),false);
    }
    cb(null,true);
}

//multer instance
const upload = multer({
    storage,
    limits:{fileSize:10*1024*1024},
    fileFilter
})

export default upload;