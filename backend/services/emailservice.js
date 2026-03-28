import transporter from "../config/mailer.js";
import { emails } from "../data/emails.js";

export const sendBulkEmails = async () => {
  for (let user of emails) {
    // console.log("Sending to:", user.email);
    try {
      await transporter.sendMail({
        from: "your@gmail.com",
        to: user.email,
        subject: "Business Opportunity 🚀",
        html: `<h3>Hello ${user.name},</h3>
               <p>This is an automated email from MERN project.</p>`
      });

      console.log("Sent to:", user.email);
    } catch (err) {
      console.log("Error:", user.email, err.message);
    }
  }
};