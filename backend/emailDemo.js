const nodemailer = require('nodemailer');

const demoEmail = async () => {
  try {
    console.log(' Starting email demo...');
    
    // 1. Create test account
    const testAccount = await nodemailer.createTestAccount();
    console.log('✅ Test account created:', testAccount.user);
    
    // 2. Create transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });
    
    // 3. Send email
    const info = await transporter.sendMail({
      from: '"Demo Test" <demo@test.com>',
      to: 'test@example.com',
      subject: 'Test Email from Node.js',
      text: 'This is a test email!',
      html: '<p>This is a <b>test email</b> from Node.js</p>'
    });
    
    // 4. Get preview URL
    const previewUrl = nodemailer.getTestMessageUrl(info);
    console.log('✅ Email sent successfully!');
    console.log('Preview URL:', previewUrl);
    
    return true;
  } catch (error) {
    console.log('❌ Error:', error.message);
    return false;
  }
};

// Run the demo
demoEmail().then(success => {
  if (success) {
    console.log('Email demo completed successfully!');
  } else {
    console.log('Email demo failed');
  }
  process.exit(0);
});