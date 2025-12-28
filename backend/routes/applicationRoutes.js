const express = require("express");
const router = express.Router();
const {
  applyScheme,
  getMyApplications,
} = require("../controllers/applicationController");
const auth = require("../middlewares/authMiddleware");

router.post("/apply", auth, applyScheme);
router.get("/my", auth, getMyApplications);

module.exports = router;
