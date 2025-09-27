import { Router } from "express";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { createJob, getJobById, getJobs } from "../controller/job.controller.js";

const router = Router();

// Public routes
router.route('/').get(getJobs);
router.route('/:id').get(getJobById);

// Protected recruiter routes
router.route('/').post(verifyJWT, createJob);

export default router;