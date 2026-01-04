import express from 'express'
import { auth } from '../../middleware/auth.middleware.js';
import { myMarks } from '../../controllers/app/user.controller.js';

const router = express.Router();
router.get("/marks",auth,myMarks);

export default router;