import express from "express";
import { applyToJob, getMyApplications, getApplicationsForJob } from "../controller/application.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/multer.middleware.js";

const router = express.Router();

// Candidate routes
router.route('/').post(verifyJWT, upload.single("resume"), applyToJob);
router.route('/my').get(verifyJWT, getMyApplications);

// Recruiter routes
router.route('/jobs/:jobId').get(verifyJWT, getApplicationsForJob);

export default router;
