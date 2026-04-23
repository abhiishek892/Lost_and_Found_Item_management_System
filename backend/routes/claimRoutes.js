const express = require("express");
const { createClaim, getClaims } = require("../controllers/claimController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createClaim);
router.get("/", protect, getClaims);

module.exports = router;
