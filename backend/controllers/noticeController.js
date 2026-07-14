const Notice = require("../models/Notice");

// GET /api/notices?category=Exam&q=midterm&sort=newest
// Public. Supports keyword search (q) and category filter, always excludes expired notices.
const getNotices = async (req, res) => {
  try {
    const { category, q, sort } = req.query;

    const filter = {
      $and: [
        { $or: [{ expiresAt: null }, { expiresAt: { $gte: new Date() } }] },
      ],
    };

    if (category && category !== "All") {
      filter.$and.push({ category });
    }

    if (q && q.trim()) {
      filter.$and.push({
        $or: [
          { title: { $regex: q.trim(), $options: "i" } },
          { description: { $regex: q.trim(), $options: "i" } },
        ],
      });
    }

    const sortOption = sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 };

    const notices = await Notice.find(filter).sort(sortOption);
    res.json({ count: notices.length, notices });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notices", error: err.message });
  }
};

// GET /api/notices/:id
const getNoticeById = async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json({ notice });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch notice", error: err.message });
  }
};

// POST /api/notices  (admin only)
const createNotice = async (req, res) => {
  try {
    const { title, description, category, priority, expiresAt, attachmentUrl } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const notice = await Notice.create({
      title,
      description,
      category,
      priority,
      expiresAt: expiresAt || null,
      attachmentUrl,
      postedBy: req.admin?.email || "Admin",
    });

    res.status(201).json({ notice });
  } catch (err) {
    res.status(400).json({ message: "Failed to create notice", error: err.message });
  }
};

// PUT /api/notices/:id  (admin only)
const updateNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json({ notice });
  } catch (err) {
    res.status(400).json({ message: "Failed to update notice", error: err.message });
  }
};

// DELETE /api/notices/:id  (admin only)
const deleteNotice = async (req, res) => {
  try {
    const notice = await Notice.findByIdAndDelete(req.params.id);
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json({ message: "Notice deleted", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete notice", error: err.message });
  }
};

// GET /api/notices/meta/categories
const getCategories = (req, res) => {
  res.json({ categories: Notice.CATEGORIES });
};

module.exports = {
  getNotices,
  getNoticeById,
  createNotice,
  updateNotice,
  deleteNotice,
  getCategories,
};