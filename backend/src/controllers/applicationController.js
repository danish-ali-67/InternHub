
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

export const getMyApplications = async (req, res) => { 

  try {
    const studentId = req.user.userId;
    const applications = await Application.find({ student: studentId })
      .populate("internship", "title company stipend location")
      .sort({ createdAt: -1 }); // Sort applications by most recent first

    return res.status(200).json({
      success: true,
      message: "Applications fetched successfully.",
      count: applications.length, // how many applications the logged-in student has submitted.
      applications, 
    });
  } catch (error) {
    console.error("Error fetching applications:", error);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};

export const getRecruiterApplicants = async (req, res) => {
  try {
    // 1. Get logged-in recruiter's ID
    const recruiterId = req.user.userId;
    // 2. Find all internships posted by this recruiter
    const internships = await Internship.find(
      { postedBy: recruiterId },

     ).select("_id");
     // 3. Extract all internship IDs
     const internshipIds = internships.map(
      (internship) => internship._id
     );
      // 4. Find applications submitted for those internships
     const applications = await Application.find({
       internship: { $in: internshipIds },
     })
      .populate("student", "name email")
      .populate("internship", "title company")
      .sort({ createdAt: -1 }); // Sort applications by most recent first

      // 5. Send response
    return res.status(200).json({
      success: true,
      message: "Applicants fetched successfully.",
      count: applications.length,
      applications,
    });
  } catch (error) {
    console.error("Error fetching applicants:", error);

    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};

export const updateApplicationStatus = async (req, res) =>{
  try {
    // 1. Get application ID and new status
    const applicationId = req.params.id;
    const { status } = req.body;

    // 2. Find application by ID
    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found.",
      });
    }
    // find the internship 
    const internship = await Internship.findById(
      application.internship
    );

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: "Associated internship not found.",
      });
     }
      // 4. verify recruiter owneershio
      if (internship.postedBy.toString() !== req.user.userId) {
        return res.status(403).json({
          success: false,
          message: "Access denied. You can only update applications for your own internships.",
        });
      }
      // validate status
      const validStatuses = ["pending", "accepted", "rejected", "shortlisted"];
      

      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid application status.",
        });
      }
      // 6. Update application status
      application.status = status;
      await application.save();
      // 7. Send response

      return res.status(200).json({
        success: true,
        message: "Application status updated successfully.",
        application,
      });

  } catch (error) {
    console.error("Error updating application status:", error);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
};