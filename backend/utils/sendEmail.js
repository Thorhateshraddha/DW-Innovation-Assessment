const nodemailer = require('nodemailer');

// Create a test email account (no configuration needed)
let testAccount = null;
let transporter = null;
let isInitialized = false;

// Initialize email transporter
const initEmail = async () => {
  try {
    // Create a test account with Ethereal
    testAccount = await nodemailer.createTestAccount();
    
    // Create transporter
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    
    console.log('✓ Ethereal email account created for testing');
    console.log('Test Email:', testAccount.user);
    console.log('Test Password:', testAccount.pass);
    
    isInitialized = true;
    return true;
  } catch (error) {
    console.error('✗ Email initialization failed:', error.message);
    isInitialized = false;
    return false;
  }
};

// Initialize email but don't block the server startup
initEmail().catch(error => {
  console.error('Email initialization error:', error);
});

// Main email sending function
const sendEmail = async (emailData) => {
  try {
    // If not initialized, try to initialize first
    if (!isInitialized) {
      await initEmail();
    }

    if (!transporter) {
      console.warn('Email transporter not initialized. Skipping email sending.');
      return { success: false, previewUrl: null };
    }

    const mailOptions = {
      from: emailData.from || '"Your App" <noreply@yourapp.com>',
      to: emailData.email,
      subject: emailData.subject,
      html: emailData.html,
      text: emailData.text || emailData.html.replace(/<[^>]*>/g, '')
    };
    
    const info = await transporter.sendMail(mailOptions);
    
    // Get preview URL for testing
    const previewUrl = nodemailer.getTestMessageUrl(info);
    
    console.log('✓ Email sent successfully to:', emailData.email);
    if (previewUrl) {
      console.log('Preview URL:', previewUrl);
    }
    
    return { success: true, previewUrl };
  } catch (error) {
    console.error('✗ Email sending failed:', error.message);
    return { success: false, previewUrl: null };
  }
};

// Welcome email template
const sendWelcomeEmail = async (email, name) => {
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

  const result = await sendEmail({
    email,
    subject: 'Welcome to Our Platform!',
    html
  });

  return result;
};

// Login email template
const sendLoginEmail = async (email, name) => {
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

  const result = await sendEmail({
    email,
    subject: 'Successful Login Notification',
    html
  });

  return result;
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendLoginEmail,
  initEmail
};