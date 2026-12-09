
import { Elysia } from "elysia";
import cors from "@elysiajs/cors";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const app = new Elysia()
  .use(cors({
     origin: [
    "http://localhost:3000",
    "https://aurelia-residences-one.vercel.app"
  ],
  }))
  .get("/", () => ({
    message: "Aurelia Residences Backend is running!",
  }))
  .post("/api/contact", async ({ body, set }) => {
    const { name, email, phone, date, message } = body || {};

    if (!name || !email || !phone || !date || !message) {
      set.status = 400;
      return { success: false, message: "Please fill all fields." };
    }

    try {
      await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.RECIPIENT_EMAIL,
        replyTo: email,
        subject: "New Aurelia Residences Viewing Request",
        text: `
Name: ${name}
Email: ${email}
Phone: ${phone}
Preferred Date: ${date}
Message: ${message}
        `,
      });

      return {
        success: true,
        message: "Your viewing request has been sent!",
      };
    } catch (error) {
      console.error("Email error:", error);
      set.status = 500;
      return { success: false, message: "Unable to send email." };
    }
  })
.listen({
  port: Number(process.env.PORT || 3001),
  hostname: "0.0.0.0",
});

console.log("Backend running at http://localhost:3001");
