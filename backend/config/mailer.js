import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "rt038639@gmail.com",
    pass: "rutw xrdy qjgu mzmr"
  }
});

export default transporter;