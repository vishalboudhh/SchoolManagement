import Student from "../../models/student.model.js";
import User from "../../models/user.model.js";
import bcrypt from "bcryptjs";

export const createStudent = async (req, res) => {
    try {
        const { name, email, password, className } = req.body;

        // 1️⃣ Required fields check
        if (!name || !email || !password || !className) {
            return res.status(400).json({
                message: "All fields are required (name, email, password, className)",
                success: false
            });
        }

        // 2️⃣ Password validation
        // if (password.length < 6) {
        //     return res.status(400).json({
        //         message: "Password must be at least 6 characters",
        //         success: false
        //     });
        //}

        // 3️⃣ Check duplicate email
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                message: "Email already exists",
                success: false
            });
        }

        // 4️⃣ Create user
        const hashedPassword = await bcrypt.hash(password, 12);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "student",
            isVerified: true,
            createdBy: req.user?._id
        });

        // 5️⃣ Create student profile
        const student = await Student.create({
            userId: user._id,
            className,
            subjects: [] // initialize subjects
        });

        return res.status(201).json({
            message: "Student created successfully",
            success: true,
            data: {
                userId: user._id,
                student
            }
        });

    } catch (error) {
        console.log("Error in createStudent controller:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};


export const updateMarks = async (req, res) => {
    try {
        const { id } = req.params; // studentId
        const { subjects } = req.body;

        // 1️⃣ Check student ID
        if (!id) {
            return res.status(400).json({
                message: "Student ID is required",
                success: false
            });
        }

        // 2️⃣ Check subjects
        if (!subjects || !Array.isArray(subjects) || subjects.length === 0) {
            return res.status(400).json({
                message: "Subjects array is required",
                success: false
            });
        }

        // 3️⃣ Validate subjects structure
        for (let subject of subjects) {
            if (!subject.name || subject.marks === undefined) {
                return res.status(400).json({
                    message: "Each subject must contain name and marks",
                    success: false
                });
            }

            if (
                typeof subject.marks !== "number" ||
                subject.marks < 0 ||
                subject.marks > 100
            ) {
                return res.status(400).json({
                    message: `Invalid marks for subject ${subject.name}`,
                    success: false
                });
            }
        }

        // 4️⃣ Find student by _id; if not found, try by userId
        let student = await Student.findById(id);
        if (!student) {
            student = await Student.findOne({ userId: id });
        }
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
                success: false
            });
        }

        // 5️⃣ Update marks
        student.subjects = subjects;
        await student.save();

        return res.status(200).json({
            message: "Marks updated successfully",
            success: true,
            data: student
        });

    } catch (error) {
        console.log("Error in updateMarks controller:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

export const uploadPhoto = async(req,res) =>{
    if(!req.file){
        return res.status(400).json({
            message:"No file uploaded",
            success:false
        })
    }
    const {id} = req.params;

    const photoPath = `/uploads/students/${req.file.filename}`;

    const user = await User.findByIdAndUpdate(
            id,
            {profile:photoPath},
            {new:true}
    );

    if(!user){
        return res.status(404).json({
            message:"User not found",
            success:false
        })
    }

    return res.status(200).json({
        message:"Profile photo uploaded",
        success:true,
        profile:user.profile
    })
};

//delete student by id and also delte the profile from the upload folder
export const deleteStudent = async(req,res) =>{
    try {
        const {id} = req.params;

        const user = await User.findByIdAndDelete(id);
        if(!user){
            return res.status(404).json({
                message:"User does not exist",
                success:false
            })
        }

        if(user.profile){
            let oldFilePath = path.join('./src/uploads',user.profile);
            fs.unlink(oldFilePath,(err)=>{
                if(err) console.log('Failed to Image update',err);
                
            })
        }

        return res.status(200).json({
            message:"student deleted successfully",
            success:true
        })

    } catch (error) {
        console.log(`Error in deleteFile controller`,error);
        return res.status(500).json({
            message:"Internal server error",
            success:false
        })
        
    }
};

//get all students

//update student
