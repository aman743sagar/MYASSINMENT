import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema({
    fullName: {
        type: String, required: true
    },
    email: {
        type: String, required: true
    },
    designation: {
        type: String
    },
    company: {
        type: String
    },
    profilePic: {
        type: String
    }, // store URL or /uploads/filename
    rating: {
        type: Number, required: true, min: 1, max: 5
    },
    title: {
        type: String, required: true
    },
    feedback: {
        type: String, required: true
    },
    media: {
        type: String
    }, // optional image url or uploaded path
    consent: {
        type: Boolean, required: true
    },
    status: {
        type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending"
    }
},{ timestamps: true })

const Testimonial=mongoose.model("Testimonial",testimonialSchema)
export default Testimonial