const express = require("express");
const router = express.Router();
const {
  getNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice,
  getCategories,
} = require("../controllers/noticeController");
const { protect } = require("../middleware/auth");

// Public routes
router.get("/", getNotices);
router.get("/meta/categories", getCategories);
router.get("/:id", getNoticeById);

// Admin-only routes
router.post("/", protect, createNotice);
router.put("/:id", protect, updateNotice);
router.delete("/:id", protect, deleteNotice);

module.exports = router;