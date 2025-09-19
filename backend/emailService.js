const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'admin@example.com',
    pass: 'yourpassword'
  }
});

async function sendAdminEmail(subject, text) {
  await transporter.sendMail({
    from: 'admin@example.com',
    to: 'admin@example.com',
    subject,
    text
  });
}

module.exports = { sendAdminEmail };
