const Claim = require("../models/Claim");
const Item = require("../models/Item");

const createClaim = async (req, res) => {
  try {
    const { itemId, message, contactInfo } = req.body;

    if (!itemId || !message || !contactInfo) {
      return res
        .status(400)
        .json({ message: "itemId, message and contactInfo are required" });
    }

    const item = await Item.findById(itemId);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    const claim = await Claim.create({
      itemId,
      userId: req.user._id,
      message,
      contactInfo,
    });

    res.status(201).json(claim);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getClaims = async (req, res) => {
  try {
    const claims = await Claim.find({ userId: req.user._id })
      .populate("itemId", "title type status")
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(claims);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createClaim,
  getClaims,
};
