import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";

export const updateProfile = async (req, res) => {
  try {
    const { name, skills, resume } = req.body; // receives the data send by the frontend/Postman for updating the profile

    const user = await User.findById(req.user.userId); // jwt middleware verifies the user token and attaches the userId to req.user

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Validate skills if provided
    if (skills !== undefined && !Array.isArray(skills)) {
        return res.status(400).json({
          success: false,
          message: "Skills must be an array.",
        });
    }
    if (skills !== undefined && !skills.every(
        (skill) => typeof skill === "string" && skill.trim() !== ""
      )
    ) {
        return res.status(400).json({
          success: false,
          message: "Skills must be an array of non-empty strings.",
       });
    }
    // Validate name if provided
    if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
        return res.status(400).json({
          success: false,
          message: "Name must be a non-empty string.",
     });
    }
    // Validate resume if provided
    if (resume !== undefined && (typeof resume !== "string" || resume.trim() === "")) {
        return res.status(400).json({
          success: false,
          message: "Resume URL cannot be empty.",
       });
    }


    if (name !== undefined) {
      user.name = name;
    }

    if (skills !== undefined) {
      user.skills = skills;
    }

    if (resume !== undefined) {
      user.resume = resume;
    }

    await user.save(); // Save the updated to mongoDB database

    res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        resume: user.resume,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server error while updating profile.",
    });
  }
};

export const uploadResume = async (req, res) => {
  try {
    // Check whether a file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please select a PDF file.",
      });
    }

    // Find the logged-in user
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Upload PDF to Cloudinary
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: "raw",
          folder: "internhub/resumes",
          public_id: `${req.user.userId}-${Date.now()}.pdf`,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );

      stream.end(req.file.buffer);
    });

    // Save Cloudinary URL in MongoDB
    user.resume = result.secure_url;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Resume uploaded successfully.",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
        skills: user.skills,
        resume: user.resume,
      },
    });
  } catch (error) {
    console.error("Resume upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload resume.",
    });
  }
};