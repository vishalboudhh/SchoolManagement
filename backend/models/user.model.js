import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        require:true,
        enum:["student","admin","superadmin"],
        default:"student"
    },
    profile:{
        type:String
    },
    isVerified:{
        type:Boolean,
        default:false
    },
    createdBy :{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    }
})

export default mongoose.model('User',userSchema);