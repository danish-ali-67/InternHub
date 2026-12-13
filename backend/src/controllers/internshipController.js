
import Internship from "../models/Internship.js";
import mongoose from "mongoose";

export const createInternship = async (req, res) => {
    try {
        const {
            title,
            company,
            description,
            location,
            stipend,
            duration,
            skills,
            deadline
        } = req.body;

        // 1. Validate required fields
        if (
            !title ||
            !company ||
            !description ||
            !location ||
            !duration ||
            !deadline
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields.",
            });
        }

        // 2. Create internship
        const internship = await Internship.create({
            title,
            company,
            description,
            location,
            stipend,
            duration,
            skills,
            deadline,

            // Get recruiter ID from verified JWT
            postedBy: req.user.userId,
        });

        // 3. Send response
        res.status(201).json({
            success: true,
            message: "Internship created successfully.",
            internship,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error.",
        });
    }
};



export const getAllInternships = async (req, res) => {
    try {
        const { search, location, minStipend } = req.query;

        // Always show open internships
        const filter = {
            status: "open",
        };

        // Search by title, company, location or skills
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } },
                { skills: { $regex: search, $options: "i" } },
            ];
        }

        // Filter by location
        if (location) {
            filter.location = {
                $regex: location,
                $options: "i",
            };
        }

        // Filter by minimum stipend
        if (minStipend !== undefined) {
            const amount = Number(minStipend);

            if (!Number.isFinite(amount) || amount < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid minimum stipend.",
                });
            }

            filter.stipend = {
                $gte: amount,  // Greater than or equal to the specified amount
            };
        }
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        if (
            !Number.isInteger(page) ||
            page < 1 ||
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 50
       ) {
        return res.status(400).json({
            success: false,
            message: "Invalid page or limit. Page must be at least 1 and limit must be between 1 and 50.",
        });
        }

    const skip = (page - 1) * limit;
    // Log the total number of documents and the number of open internships
    console.log("Total documents:", await Internship.countDocuments());

    console.log(
      "Open internships:",
       await Internship.countDocuments({ status: "open" })
    );

    console.log(
      "Sample documents:",
      await Internship.find().select("title status")
    );

        const internships = await Internship.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Internship.countDocuments(filter);

        res.status(200).json({
          success: true,
          count: internships.length,
          total,
          page,
          pages: Math.ceil(total / limit),
          internships,
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error.",
        });
    }
};

export const getInternshipById = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid internship ID.",
            });
        }

        // Find an open internship
        const internship = await Internship.findOne({
            _id: id,
            status: "open",
        });

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found.",
            });
        }

        return res.status(200).json({
            success: true,
            internship,
        });

    } catch (error) {
        console.error("Error fetching internship:", error);

        return res.status(500).json({
            success: false,
            message: "Server error.",
        });
    }
};


export const getMyInternships = async (req, res) => {
    try {
        const internships = await Internship.find({
            postedBy: req.user.userId,
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: internships.length,
            internships,
        });

    } catch (error) {
        console.error("Error fetching recruiter's internships:", error);

        return res.status(500).json({
            success: false,
            message: "Server error.",
        });
    }
};

export const closeInternship = async (req, res) => {
    try {
        const { id } = req.params;

        // Find the internship
        const internship = await Internship.findById(id);

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found."
            });
        }

        // Check ownership
        if (internship.postedBy.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to close this internship."
            });
        }

        // Close the internship
        internship.status = "closed";
        await internship.save();

        return res.status(200).json({
            success: true,
            message: "Internship closed successfully.",
            internship
        });

    } catch (error) {
        console.error("Error closing internship:", error);

        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
};


export const updateInternship = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            company,
            description,
            location,
            stipend,
            duration,
            skills,
            deadline
        } = req.body;

        // 1. Find the internship
        const internship = await Internship.findById(id);

        if (!internship) {
            return res.status(404).json({
                success: false,
                message: "Internship not found."
            });
        }

        // 2. Check ownership
        if (internship.postedBy.toString() !== req.user.userId) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to edit this internship."
            });
        }

        // 3. Update the fields
        if (title !== undefined) internship.title = title;
        if (company !== undefined) internship.company = company;
        if (description !== undefined) internship.description = description;
        if (location !== undefined) internship.location = location;
        if (stipend !== undefined) internship.stipend = stipend;
        if (duration !== undefined) internship.duration = duration;
        if (skills !== undefined) internship.skills = skills;
        if (deadline !== undefined) internship.deadline = deadline;

        // 4. Save changes
        await internship.save();

        return res.status(200).json({
            success: true,
            message: "Internship updated successfully.",
            internship
        });

    } catch (error) {
        console.error("Error updating internship:", error);

        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
};





