//route > admin.js 
const express = require("express");
const router = express.Router();
const User = require("../models/User");
// const Support = require("../models/Support");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

// GET ALL USERS
router.get("/users", auth, admin, async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET ALL SUPPORT MESSAGES
// router.get("/supports", auth, admin, async (req, res) => {
//   try {
//     const supports = await Support.find()
//       .populate("userId", "name email")
//       .sort({ createdAt: -1 });

//     res.json(supports);
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

//  DELETE user
// DELETE USER
router.delete("/users/:id", auth, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user)
      return res.status(404).json({ message: "User not found" });

    if (user.role === "admin")
      return res.status(400).json({ message: "Cannot delete admin" });

    await user.deleteOne();

    res.json({ message: "User deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;