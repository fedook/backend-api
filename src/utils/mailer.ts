import nodemailer from "nodemailer";

export const sendVerificationEmail = async (email: string, token: string) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const url = `http://localhost:5000/auth/verify/${token}`;

  await transporter.sendMail({
    from: '"Portfolio API" <noreply@example.com>',
    to: email,
    subject: "Verify your email",
    html: `<b>Click <a href="${url}">here</a> to verify your account.</b>`,
  });
};