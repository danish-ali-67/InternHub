
import Application from "../models/Application.js";
import Internship from "../models/Internship.js";
import User from "../models/User.js";

export const applyToInternship = async (req, res) => {
  try {
    const internshipId = req.params.id;
    const { coverLetter } = req.body;
    const studentId = req.user.userId;

    // 1. Check if internship exists
    const internship = await Internship.findById(internshipId);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Internship not found.",
      });
    }

    // 2. Check if internship is open
    if (internship.status !== "open") {
      return res.status(400).json({
        success: false,
        message: "This internship is closed for applications.",
      });
    }

    // 3. Check for duplicate application
    const existingApplication = await Application.findOne({
      student: studentId,
      internship: internshipId,
    });

    if (existingApplication) {
      return res.status(409).json({
        success: false,
        message: "You have already applied to this internship.",
      });
    }

    // 4. Find student and get resume
    const user = await User.findById(studentId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Student not found.",
      });
    }

    if (!user.resume) {
      return res.status(400).json({
        success: false,
        message: "Please upload your resume before applying.",
      });
    }

    // 5. Create application
    const application = new Application({
      student: studentId,
      internship: internshipId,
      resume: user.resume,
      coverLetter,
    });

    // 6. Save application
    await application.save();

    // 7. Send response
    return res.status(201).json({
      success: true,
      message: "Application submitted successfully.",
      application,
    });

  } catch (error) {
    console.error("Error applying to internship:", error);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};
