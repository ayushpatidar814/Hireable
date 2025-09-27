import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
import dotenv from 'dotenv';
dotenv.config();

    cloudinary.config({ 
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
        api_key: process.env.CLOUDINARY_API_KEY, 
        api_secret: process.env.CLOUDINARY_API_SECRET
    });

    const uploadCloudinary = async (localFilePath) => {
        try {
            if(!localFilePath) return null

            //upload file
            const response = await cloudinary.uploader.upload(localFilePath, {
                resource_type: "raw",
                type: "upload",
                use_filename: true,
                unique_filename: false,
                overwrite: true,
            })
            
            fs.unlinkSync(localFilePath)
            return response;

        } catch (error) {
            fs.unlinkSync(localFilePath) 
            return null;
        }
    }

export {uploadCloudinary}
