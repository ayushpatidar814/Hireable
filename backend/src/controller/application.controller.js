import { Application } from "../models/application.models.js";
import { Job } from "../models/job.models.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { uploadCloudinary } from "../utils/cloudinary.js";

const applyToJob = asyncHandler(async (req, res) => {
    const { jobId } = req.body;

    if(!jobId){
        throw new ApiError(400, "Job Id required")
    }

    const job = await Job.findById(jobId)

    if(!job){
        throw new ApiError(400, "Job not found")
    }

    const existingJob = await Application.findOne({job: jobId, applicant: req.user.id})

    if(existingJob){
        throw new ApiError(400, "Already applied")
    }

    const resumeLocalPath = req.file?.path;

    if(!resumeLocalPath){
        throw new ApiError(400, "Resume is required")
    }

    const resume = await uploadCloudinary(resumeLocalPath);

    const application = await Application.create({
        job: jobId,
        applicant: req.user.id,
        resume: resume.secure_url.replace("/image/upload/", "/raw/upload/")
    })

    return res
    .status(200)
    .json(
        new ApiResponse(200, application, "Applied to this job successfully")
    )
})


const getMyApplications = asyncHandler( async (req, res) => {
    const applications = await Application.find({ applicant: req.user.id })
    .populate("job", "title company location")
    .populate("applicant", "name email");

    return res
    .status(200)
    .json(
        new ApiResponse(200, applications, "Applied jobs fetched successfully")
    )
})

const getApplicationsForJob = asyncHandler(async (req, res) => {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);
    
    if (!job) {
        throw new ApiError(400, "Job not found")
    }

    if (job.createdBy.toString() !== req.user.id) {
      throw new ApiError(400, "Not authorized")
    }

    const applications = await Application.find({ job: jobId })
    .populate("applicant", "name email role")
    .populate("job", "title company");

    return res
    .status(200)
    .json(
        new ApiResponse(200, applications, "Fetched applications successfully")
    )
})

const updateApplicationStatus = asyncHandler(async (req, res) => {
// Features to be added in future.
})

export { applyToJob, getMyApplications, getApplicationsForJob }