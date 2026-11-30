import bcrypt from "bcryptjs";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    try{
        const { name, email, password } = req.body;  // This gets data sent by the frontend/Postman.
        //1. Check required fields

        if(!name || !email || !password) {
            return res
            .status(400)
            .json({
                success: false,
                message: "Please provide name, email and password",
            });
        }
        //2.  Check if user already exists
        const existingUser = await User.findOne({email});

        if(existingUser){
            return res
            .status(409)
            .json({
                success: false,
                message: "User with this email already exists",
            });
        }
        //3. Hash Password:- We never save the original password-> $2b$12$ 
        const hashedPassword = await bcrypt.hash(password, 12);

        //4. Create User-> This creates a document in MongoDB.
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        //5. Send response
        res
        .status(201)
        .json({
            success: true,
            message: "User registered successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    }
    catch( error ){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server error",
        });

    }

};
export const loginUser = async (req, res)=> {
    try{
        const { email, password } = req.body;

        // 1. Check required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }
        // 2. Find user
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }
        // 3. Compare password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );
        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }
        //4. Generate JWT
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d",
            }
        );
        // 5. Send response
        res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
        });
    } catch (error){
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
     
};

export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
}

// module.exports = {
//     registerUser,
//     loginUser,
//     getMe,

// };