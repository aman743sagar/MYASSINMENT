import Testimonial from "../Models/testimonial.js";

export const createTestimonial = async (req, res) => {
  try {
    const { fullName, email, designation, company, rating, title, feedback, consent } = req.body;

    let profilePicPath = null;
    if (req.files && req.files.profilePic) {
      profilePicPath = `${req.protocol}://${req.get("host")}/uploads/${req.files.profilePic[0].filename}`;
    }

    let mediaPath = null;
    if (req.files && req.files.media) {
      mediaPath = `${req.protocol}://${req.get("host")}/uploads/${req.files.media[0].filename}`;
    }

    const newTestimonial = new Testimonial({
      fullName,
      email,
      designation,
      company,
      profilePic: profilePicPath,
      rating,
      title,
      feedback,
      media: mediaPath,
      consent: consent === "true" || consent === true,
    });

    await newTestimonial.save();
    res.status(201).json(newTestimonial);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getApprovedTestimonial = async (req, res) => {
  try {
    const filter = { status: "Approved" };
    if (req.query.rating) filter.rating = Number(req.query.rating);
    if (req.query.designation) filter.designation = req.query.designation;

    const testimonials = await Testimonial.find(filter).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getTestimonialById = async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) return res.status(404).json({ message: "Testimonial not found" });
    res.json(testimonial);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
