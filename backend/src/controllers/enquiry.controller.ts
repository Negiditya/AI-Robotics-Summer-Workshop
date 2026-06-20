import type { Request, Response } from "express";
import Enquiry from "../models/enquiry.model";

export const submitEnquiry = async (
    req: Request,
    res: Response
) => {
    try {
        const name = req.body.name?.trim();
        const email = req.body.email?.trim();
        const phone = req.body.phone?.trim();

        if (!name || !email || !phone) {
            return res.status(400).json({
                success: false,
                message: "All fields are required",
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address",
            });
        }

        const phoneRegex = /^[0-9]{10}$/;

        if (!phoneRegex.test(phone)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 10-digit phone number",
            });
        }

        const enquiry = await Enquiry.create({
            name,
            email,
            phone,
        });

        return res.status(201).json({
            success: true,
            message: "Registration submitted successfully",
            enquiry,
        });
    } catch (error) {
        console.error("Enquiry Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong",
        });
    }
};