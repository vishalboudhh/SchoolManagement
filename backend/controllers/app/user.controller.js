import Student from "../../models/student.model.js";

export const myMarks = async(req,res)=>{
    try {
        const data = await Student.findOne({userId:req.user._id});
        
        if(!data){
            return res.status(400).json({
                message:"Student marks data is not present",
                success:false
            })
        }

        return res.status(200).json({
            message:"Marks data fetched successfully",
            success:true,
            data
        })

    } catch (error) {
        console.log(`Error`,error);
        return res.status(500).json({
            message:"Internal server error",
            success:false
        });
        
    }
}