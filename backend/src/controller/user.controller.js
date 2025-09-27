import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from '../utils/ApiError.js'
import { User } from '../models/user.models.js'
import { ApiResponse } from "../utils/ApiResponse.js";
import jwt from 'jsonwebtoken';


const registerUser = asyncHandler( async (req, res) => {
    
    const { email, fullName, password, role} = req.body;
    if( [fullName, email, password, role].some((field) => field?.trim() === "") ){
        throw new ApiError(400, "All fields are required")
    }

    const existedUser = await User.findOne({email})

    if(existedUser){
        throw new ApiError(409, "User already exist")
    }

    const user = await User.create({
        fullName,
        email,
        password,
        role
    })

    const createdUser = await User.findById(user._id).select("-password")

    if(!createdUser){
        throw new ApiError(500, "Something went wrong while registration")
    }

    return res.status(201).json(
        new ApiResponse(200, createdUser, "User registered successfully")
    )

})

const loginUser = asyncHandler( async (req, res) => {
    
    const {email, password} = req.body;
    
    if(!email){
        throw new ApiError(400, "Email ID is required")
    }

    const user = await User.findOne({email})

    if(!user){
        throw new ApiError(404, "User does not exist")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if(!isPasswordValid){
        throw new ApiError(401, "Invalid user credentials")
    }

    const token = jwt.sign(
      { 
        id: user._id, 
        role: user.role 
      },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    const loggedInUser = await User.findById(user._id).select("-password")

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            {
                user: loggedInUser, token
            },
            "User logged in successfully"
        )
    )
})

const getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.id).select("-password")

    if(!user){
        throw new ApiError(404, "User not found")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(200, user, "Fetched profile details successfully")
    )
})

const logoutUser = asyncHandler(async (req, res) => {
// Features to be added in future.
})

const changeCurrentPassword = asyncHandler(async (req, res) => {
    // Features to be added in future.
})

const updateAccountDetails = asyncHandler(async (req, res) => {
    // Features to be added in future.
})

export { registerUser, loginUser, getProfile };