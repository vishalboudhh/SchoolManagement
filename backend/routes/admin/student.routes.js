import express from 'express';
import { auth } from '../../middleware/auth.middleware.js';
import { allowRoles } from '../../middleware/role.middleware.js';
import { createStudent, updateMarks, uploadPhoto } from '../../controllers/admin/student.controller.js';
import upload from '../../middleware/upload.middleware.js';
import multer from 'multer';

const router = express.Router();

router.post("/student", auth, allowRoles("admin", "superadmin"), createStudent);
router.put("/marks/:id", auth, allowRoles("admin", "superadmin"), updateMarks);

const uploadSingle = (fieldName) => (req, res, next) => {
    const handler = upload.single(fieldName);
    handler(req, res, function(err) {
        if (err instanceof multer.MulterError) {
            return res.status(400).json({ message: err.message, success: false });
        } else if (err) {
            return res.status(400).json({ message: err.message, success: false });
        }
        next();
    });
};

router.post("/upload-photo/:id", auth,
    allowRoles("admin", "superadmin"),
    uploadSingle("profile"),
    uploadPhoto);

export default router;