// Creates (or resets) the default admin account and a couple of sample notices.
// Run with: npm run seed
require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const Notice = require("./models/Notice");

const run = async () => {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || "admin@college.edu").toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "Admin@12345";

  let admin = await Admin.findOne({ email });
  if (admin) {
    admin.password = password;
    await admin.save();
    console.log(`Existing admin updated: ${email}`);
  } else {
    admin = await Admin.create({ name: "Administrator", email, password });
    console.log(`Admin created: ${email} / ${password}`);
  }

  const existingCount = await Notice.countDocuments();
  if (existingCount === 0) {
    await Notice.insertMany([
      {
        title: "Mid-Term Examination Schedule Released",
        description: "The mid-term examination timetable for all departments has been published. Please check the department notice board for your specific slot.",
        category: "Exam",
        priority: "High",
        postedBy: email,
      },
      {
        title: "Annual Cultural Fest - Registrations Open",
        description: "Registrations for the annual cultural fest are now open. Students interested in dance, music, or drama events can register at the student council office.",
        category: "Event",
        priority: "Normal",
        postedBy: email,
      },
      {
        title: "College Closed for Public Holiday",
        description: "The college will remain closed on account of a public holiday. Regular classes will resume the following day.",
        category: "Holiday",
        priority: "Normal",
        postedBy: email,
      },
    ]);
    console.log("Sample notices inserted");
  } else {
    console.log("Notices already exist, skipping sample data");
  }

  await mongoose.disconnect();
  console.log("Seeding complete");
};

run().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});