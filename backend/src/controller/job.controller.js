import { Job } from '../models/job.models.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const createJob = asyncHandler(async (req, res) => {
    const { title, description, company, location } = req.body;

    if(!title || !description || !company || !location){
        throw new ApiError(400, "All field required")
    }

    const job = await Job.create({
      title,
      description,
      company,
      location,
      createdBy: req.user.id, 
    });

    return res
    .status(200)
    .json(
        new ApiResponse(200, job, "Job created successfully")
    )
})

const getJobs = asyncHandler( async (req, res) => {
    const jobs = await Job.find().populate("createdBy", "name email role");

    if(!jobs){
        throw new ApiError(400, "No jobs available")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, jobs, "Jobs fetched successfully")
    )
})

const getJobById = asyncHandler( async (req, res) => {
    const job = await Job.findById(req.params.id).populate("createdBy", "name email role");

    if(!job){
        throw new ApiError(400, "Job not found")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, job, "Job fetched successfully")
    )
})

const updateJob = asyncHandler(async (req, res) => {
// Features to be added in future.
})

const deleteJob = asyncHandler(async (req, res) => {
// Features to be added in future.
})

export { createJob, getJobs, getJobById }