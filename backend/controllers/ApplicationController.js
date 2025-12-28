const Application = require("../models/application");
const Scheme = require("../models/Scheme");

/* APPLY TO SCHEME */
exports.applyScheme = async (req, res) => {
  try {
    const { schemeId } = req.body;
    const studentId = req.user.id; // from auth middleware

    const scheme = await Scheme.findById(schemeId);
    if (!scheme) {
      return res.status(404).json({ message: "Scheme not found" });
    }

    // prevent duplicate apply
    const alreadyApplied = await Application.findOne({
      studentId,
      schemeId,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = new Application({
      studentId,
      schemeId,
      donorId: scheme.donorId,
    });

    await application.save();

    res.status(201).json({
      message: "Application submitted successfully",
      application,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* GET MY APPLIED SCHEMES */
exports.getMyApplications = async (req, res) => {
  try {
    const studentId = req.user.id;

    const applications = await Application.find({ studentId })
      .populate("schemeId");

    res.json({
      success: true,
      applications,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
