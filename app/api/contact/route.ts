import { NextRequest , NextResponse } from "next/server";
import nodemailer from "nodemailer";



export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json();

     const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com", 
      port: 587, // or 465 for SSL
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USER, // your email
        pass: process.env.EMAIL_PASS, // your email password or app password
      },
    });

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: "abdullahfaheem748@gmail.com", // your receiving email
        subject: `New Contact Form Submission from ${name}`,
        text: `
        Name: ${name}
        Email: ${email}
        Phone: ${phone}
        Message: ${message}
        `,
    };
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ message: "Message sent successfully" }, { status: 200 });
    } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ message: "Failed to send message" }, { status: 500 });
    }
}





     
