import express from "express";
import { sendBulkEmails } from "../services/emailservice.js";

const router = express.Router();

router.get("/send-emails", async (req, res) => {
  await sendBulkEmails();
  console.log("All emails sent successfully");
  res.json({
    message: "Emails sent successfully 🚀"
  });
});

export default router;