import nodemailer from "nodemailer";

export default async function sendEmail(to, subject, text) {

  const smtpHost     = "smtp.gmail.com";
  const smtpPort     = 587;
  const smtpSecure   = false;               
  const smtpUser     = "sdonsalamanca@gmail.com";
  const smtpPass     = "utgu hkwc plch wawg";  


  const transporter = nodemailer.createTransport({
    host:     smtpHost,
    port:     smtpPort,
    secure:   smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    }, 
  });

  await transporter.sendMail({
    from:    smtpUser,
    to,
    subject,
    text,
  });

  console.log(`Email sent to ${to}`);
}
