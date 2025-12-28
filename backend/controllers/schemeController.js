const Scheme = require("../models/Scheme");

/* CREATE SCHEME (ACTIVE) */
exports.createScheme = async (req, res) => {
  try {
    const scheme = new Scheme({
      schemeName: req.body.schemeName,
      description: req.body.description,
      scholarshipAmount: req.body.scholarshipAmount,


      incomeLimit: req.body.incomeLimit,
      educationLevel: req.body.educationLevel,
      ageLimit: req.body.ageLimit,
      category: req.body.category,
      gender: req.body.gender,
      deadline: req.body.deadline,

      documents: req.body.documents,
      extraConditions: req.body.extraConditions,

      status: "active",
      donorId: req.user.id,
    });

    await scheme.save();
    res.status(201).json({ message: "Scheme created", scheme });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* SAVE DRAFT */
exports.saveDraft = async (req, res) => {
  try {
    const draft = new Scheme({
      ...req.body,
      schemeName: req.body.schemeName,
      description: req.body.description,
      scholarshipAmount: req.body.scholarshipAmount,

      donorId: req.user.id,
      status: "draft",
    });

    await draft.save();
    res.status(201).json({ message: "Draft saved", draft });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* GET DONOR SCHEMES */
exports.getMySchemes = async (req, res) => {
  try {
    const filter = { donorId: req.user.id };

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const schemes = await Scheme.find(filter).sort({ createdAt: -1 });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* UPDATE SCHEME */
exports.updateScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findOneAndUpdate(
      { _id: req.params.id, donorId: req.user.id },
      req.body,
      { new: true }
    );

    if (!scheme) {
      return res.status(404).json({ message: "Scheme not found" });
    }

    res.json({ message: "Scheme updated", scheme });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findOneAndUpdate(
      { _id: req.params.id, donorId: req.user.id },
      { status: "closed" },
      { new: true }
    );

    if (!scheme) {
      return res.status(404).json({ message: "Scheme not found" });
    }

    res.json({ message: "Scheme cancelled", scheme });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.autoExpireSchemes = async () => {
  const today = new Date();

  await Scheme.updateMany(
    { status: "active", deadline: { $lt: today } },
    { status: "closed" }
  );
};

exports.deleteScheme = async (req, res) => {
  try {
    await Scheme.findOneAndDelete({
      _id: req.params.id,
      donorId: req.user.id,
      status: "draft",
    });

    res.json({ message: "Draft deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAvailableSchemesForStudents = async (req, res) => {
  const schemes = await Scheme.find();
  res.json({
    success: true,
    count: schemes.length,
    schemes
  });
};
