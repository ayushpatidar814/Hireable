import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import jwt from 'jsonwebtoken'

export const verifyJWT = asyncHandler(async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
    
        if(!token){
            throw new ApiError(401, "Unauthorized request")
        }
    
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET || "secretkey")
        req.user = decodedToken;

        next()
        
    } catch (error) {
        throw new ApiError(401, error?.message || "Invalid access token")
    }

})