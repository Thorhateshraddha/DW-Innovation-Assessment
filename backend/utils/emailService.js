 const nodemailer = require('nodemailer');

// Simple function to send welcome email
const sendWelcomeEmail = async (email, name) => {
  try {
    console.log('Attempting to send welcome email to:', email);
    
    // Create a test account
    const testAccount = await nodemailer.createTestAccount();
    
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #333; text-align: center;">Welcome to Our Platform!</h2>
        <p>Hello <strong>${name}</strong>,</p>
        <p>You have successfully registered to our platform. We're excited to have you on board!</p>
        <p>If you have any questions, feel free to contact our support team.</p>
        <br>
        <p>Best regards,<br>The Team</p>
      </div>
    `;

    const mailOptions = {
      from: '"Your App" <noreply@yourapp.com>',
      to: email,
      subject: 'Welcome to Our Platform!',
      html: html
    };
    
    const info = await transporter.sendMail(mailOptions);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    
    console.log('✓ Welcome email sent successfully to:', email);
    console.log('Preview URL:', previewUrl);
    
    return { success: true, previewUrl };
  } catch (error) {
    console.error('✗ Welcome email sending failed:', error.message);
    return { success: false, previewUrl: null };
  }
};

// Simple function to send login email
const sendLoginEmail = async (email, name) => {
  try {
    console.log('Attempting to send login email to:', email);
    
    // Create a test account
    const testAccount = await nodemailer.createTestAccount();
    
    // Create transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #333; text-align: center;">Login Notification</h2>
        <p>Hello <strong>${name}</strong>,</p>
        <p>You have successfully logged into your account.</p>
        <p>If this wasn't you, please contact our support team immediately.</p>
        <br>
        <p>Best regards,<br>The Team</p>
      </div>
    `;

    const mailOptions = {
      from: '"Your App" <noreply@yourapp.com>',
      to: email,
      subject: 'Successful Login Notification',
      html: html
    };
    
    const info = await transporter.sendMail(mailOptions);
    const previewUrl = nodemailer.getTestMessageUrl(info);
    
    console.log('✓ Login email sent successfully to:', email);
    console.log('Preview URL:', previewUrl);
    
    return { success: true, previewUrl };
  } catch (error) {
    console.error('✗ Login email sending failed:', error.message);
    return { success: false, previewUrl: null };
  }
};

module.exports = {
  sendWelcomeEmail,
  sendLoginEmail
};
