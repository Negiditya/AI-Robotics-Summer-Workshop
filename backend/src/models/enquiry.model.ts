import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            trim: true,
        },

        phone: {
            type: String,
            required: true,
            match: [/^[0-9]{10}$/, "Invalid phone number"],
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Enquiry", enquirySchema);