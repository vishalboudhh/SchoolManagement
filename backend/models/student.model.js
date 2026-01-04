import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },
    className:{
        type:String,
        required:true      
    },
    subjects:[
        {
            name:String,
            marks:Number
        }
    ]
});

export default mongoose.model('Student',studentSchema)