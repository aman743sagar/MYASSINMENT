import Testimonial from "../Models/testimonial.js";

export const login = (req, res) => {
    try {
        const { email, password } = req.body;
        if (email == "admin@demo.com" && password == "admin123") {
            return res.json({ success: true, message: "Login successful" });
        }
    } catch (error) {
        return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

}


export const getAllTestimonial = async (req,res) => {
    try {
        const testimonial = await Testimonial.find()
        res.json(testimonial)
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export const updateStatus = async (req,res) => {
    try {
        const { status } = req.body;
        if (!["Pending", "Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }
        const t = await Testimonial.findByIdAndUpdate(req.params.id, { status }, { new: true });
        if (!t) return res.status(404).json({ message: "Not found" });
        res.json(t);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


export const deleteTestimonial= async(req,res)=>{
    try {
        const t= await Testimonial.findByIdAndDelete(req.params.id);
        if(!t) return res.status(404).json({message:"Not Found"})
        res.json({message:"Deleted Successfully"})
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}