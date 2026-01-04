import jwt from 'jsonwebtoken';
import User from '../models/user.model.js';

export const auth = async(req,res,next) =>{
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if(!token){
            return res.status(401).json({
                message:"Token is missing",
                success:false
            });
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        next();
    } catch (error) {
        console.log(`Error in auth middleware`,error);
    }
} 