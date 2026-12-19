import nodemailer from 'nodemailer';
import PDFDocument from 'pdfkit';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * Base template for all system emails
 */
const getBaseTemplate = (title, content) => `
  <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #f0f0f0; border-radius: 16px; overflow: hidden;">
    <!-- Header -->
    <div style="background-color: #FF9800; padding: 40px 20px; text-align: center;">
      <h1 style="color: #ffffff; margin: 0; font-size: 32px; font-weight: 900; letter-spacing: -1px;">LittleKG</h1>
      <p style="color: rgba(255,255,255,0.8); margin: 5px 0 0; font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 2px;">Premium Learning Universe</p>
    </div>
    
    <!-- Body -->
    <div style="padding: 40px; color: #333333; line-height: 1.6;">
      <h2 style="color: #1a1a1a; font-size: 24px; font-weight: 800; margin-top: 0; margin-bottom: 20px;">${title}</h2>
      ${content}
    </div>
    
    <!-- Footer -->
    <div style="padding: 30px 40px; background-color: #fafafa; border-top: 1px solid #eeeeee; text-align: center;">
      <p style="margin: 0; color: #888888; font-size: 12px;">
        &copy; ${new Date().getFullYear()} LittleKG EdTech Platforms. All rights reserved.
      </p>
      <p style="margin: 10px 0 0; color: #888888; font-size: 12px;">
        Digital learning solutions for early childhood education.
      </p>
      <div style="margin-top: 20px;">
        <a href="mailto:support@littlekg.land" style="color: #FF9800; text-decoration: none; font-weight: bold; font-size: 12px;">Contact Help Desk</a>
      </div>
    </div>
  </div>
`;

export async function sendWelcomeEmail(userEmail, userName) {
  const content = `
    <p>We are pleased to inform you that your registration with LittleKG is successful. We are excited to have you and your child join our community of learners.</p>
    <div style="background: #FFF9F2; border-left: 4px solid #FF9800; padding: 20px; border-radius: 8px; margin: 30px 0;">
      <p style="margin: 0; font-weight: bold; color: #FF9800;">Getting Started</p>
      <ul style="margin: 10px 0 0; padding-left: 20px; color: #666;">
        <li>Access the Discovery Hub to see available activities.</li>
        <li>Review your child's progress in the Skill Growth dashboard.</li>
        <li>Participate in interactive sessions via the Student Portal.</li>
      </ul>
    </div>
    <p>Please feel free to reach out to us if you have any questions or require assistance during your journey.</p>
  `;

  const mailOptions = {
    from: `"LittleKG" <${process.env.SMTP_USER}>`,
    to: userEmail,
    subject: 'Registration Successful - Welcome to LittleKG',
    html: getBaseTemplate(`Welcome to the Community, ${userName}`, content),
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Welcome email sent to ${userEmail}`);
  } catch (error) {
    console.error('Error sending welcome email:', error);
  }
}

export async function sendAdminNotification(userDetails) {
  const adminEmail = process.env.NOTIFICATION_RECEIVER || 'harikrishnanmirash@gmail.com';
  const content = `
    <p>A new user has registered on the platform. Please find the registration details below for your records.</p>
    <table style="width: 100%; border-collapse: collapse; margin: 30px 0; border: 1px solid #eeeeee;">
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold; width: 40%;">Parent Name</td><td style="padding: 12px; border: 1px solid #eeeeee;">${userDetails.name}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Parent Email</td><td style="padding: 12px; border: 1px solid #eeeeee;">${userDetails.email}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Parent Phone</td><td style="padding: 12px; border: 1px solid #eeeeee;">${userDetails.phone}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Child Name</td><td style="padding: 12px; border: 1px solid #eeeeee;">${userDetails.child_name}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Child Age</td><td style="padding: 12px; border: 1px solid #eeeeee;">${userDetails.child_age}</td></tr>
    </table>
    <p style="font-size: 12px; color: #888;">This is an automated administrative notification from the LittleKG backend system.</p>
  `;

  const mailOptions = {
    from: `"LittleKG System" <${process.env.SMTP_USER}>`,
    to: adminEmail,
    subject: `New User Registration: ${userDetails.name}`,
    html: getBaseTemplate('Registration Alert', content),
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending admin notification:', error);
  }
}

/**
 * Generates a PDF buffer for the invoice
 */
async function generateInvoicePDF(invoiceDetails) {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      const buffers = [];
      doc.on('data', buffers.push.bind(buffers));
      doc.on('end', () => resolve(Buffer.concat(buffers)));

      // Header
      doc.fillColor('#FF9800').fontSize(28).text('LittleKG', 50, 50, { align: 'left' });
      doc.fillColor('#444444').fontSize(10).text('Premium Learning Universe', 50, 85);
      
      doc.fillColor('#000000').fontSize(20).text('TAX INVOICE', 400, 50, { align: 'right' });
      doc.fontSize(10).text(`#${invoiceDetails.invoice_no}`, 400, 75, { align: 'right' });
      doc.text(`Date: ${new Date().toLocaleDateString('en-IN')}`, 400, 90, { align: 'right' });

      doc.moveDown(4);

      // Billing Info
      doc.fontSize(12).fillColor('#FF9800').text('BILL TO:', 50, 160);
      doc.fillColor('#000000').fontSize(10).text(invoiceDetails.name || 'Valued Parent', 50, 180);
      doc.text(invoiceDetails.email, 50, 195);
      if (invoiceDetails.phone) doc.text(`Phone: ${invoiceDetails.phone}`, 50, 210);

      // Subscription Info
      doc.fontSize(12).fillColor('#FF9800').text('MEMBERSHIP DETAILS:', 310, 160);
      doc.fillColor('#000000').fontSize(10).text(`Plan: 1-Month Learning Voyage`, 310, 180);
      doc.text(`Valid Until: ${new Date(invoiceDetails.expiry_date).toLocaleDateString('en-IN')}`, 310, 195);
      doc.text(`Status: Active Premium`, 310, 210);

      doc.moveDown(4);

      // Table Header
      const tableTop = 280;
      doc.rect(50, tableTop, 500, 25).fill('#F9F9F9');
      doc.fillColor('#444444').fontSize(10).text('Description', 60, tableTop + 8);
      doc.text('Amount (INR)', 450, tableTop + 8, { align: 'right' });

      // Table Row
      doc.fillColor('#000000').text('1-Month Full Access Membership', 60, tableTop + 40);
      doc.text(`₹${invoiceDetails.amount.toFixed(2)}`, 450, tableTop + 40, { align: 'right' });

      // Total
      doc.rect(50, tableTop + 70, 500, 1).fill('#EEEEEE');
      doc.fontSize(14).fillColor('#FF9800').text('TOTAL PAID', 60, tableTop + 90);
      doc.text(`₹${invoiceDetails.amount.toFixed(2)}`, 450, tableTop + 90, { align: 'right' });

      // Footer
      doc.fontSize(10).fillColor('#888888').text('Thank you for choosing LittleKG for your child\'s education!', 50, 700, { align: 'center', width: 500 });
      doc.fontSize(8).text('This is a computer-generated invoice and does not require a signature.', 50, 715, { align: 'center', width: 500 });

      doc.end();
    } catch (err) {
      reject(err);
    }
  });
}

export async function sendInvoiceEmail(userDetails, invoiceDetails) {
  const content = `
    <p>Thank you for your payment. Your subscription is now active. Please find your official receipt details below.</p>
    
    <div style="background: #fafafa; padding: 25px; border-radius: 12px; margin: 30px 0; border: 1px solid #eeeeee;">
      <table style="width: 100%;">
        <tr>
          <td><p style="margin: 0; color: #888; font-size: 10px; text-transform: uppercase;">Invoice No</p><b style="font-size: 16px;">${invoiceDetails.invoice_no}</b></td>
          <td style="text-align: right;"><p style="margin: 0; color: #888; font-size: 10px; text-transform: uppercase;">Date</p><b>${new Date().toLocaleDateString('en-IN')}</b></td>
        </tr>
      </table>
    </div>

    <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
      <tr style="border-bottom: 2px solid #FF9800;">
        <th style="padding: 12px 0; text-align: left; font-size: 12px;">Description</th>
        <th style="padding: 12px 0; text-align: right; font-size: 12px;">Amount</th>
      </tr>
      <tr>
        <td style="padding: 15px 0; border-bottom: 1px solid #eeeeee; font-size: 14px;">1-Month Full Access Membership</td>
        <td style="padding: 15px 0; border-bottom: 1px solid #eeeeee; text-align: right; font-size: 14px;">INR ${invoiceDetails.amount.toFixed(2)}</td>
      </tr>
      <tr>
        <td style="padding: 15px 0; text-align: right;"><b>TOTAL PAID</b></td>
        <td style="padding: 15px 0; text-align: right; color: #FF9800; font-size: 18px; font-weight: 800;">INR ${invoiceDetails.amount.toFixed(2)}</td>
      </tr>
    </table>

    <div style="background: #FFF9F2; padding: 20px; border-radius: 8px; font-size: 13px; color: #666;">
      <p style="margin: 0;"><b>Access Valid Until:</b> ${new Date(invoiceDetails.expiry_date).toLocaleDateString('en-IN')}</p>
      <p style="margin: 5px 0 0;">A PDF copy of this invoice has been attached for your records.</p>
    </div>
  `;

  try {
    const pdfBuffer = await generateInvoicePDF({ ...userDetails, ...invoiceDetails });
    const mailOptions = {
      from: `"LittleKG" <${process.env.SMTP_USER}>`,
      to: userDetails.email,
      subject: `Invoice - LittleKG Subscription: ${invoiceDetails.invoice_no}`,
      html: getBaseTemplate('Payment Receipt', content),
      attachments: [{ filename: `LittleKG_Invoice_${invoiceDetails.invoice_no}.pdf`, content: pdfBuffer, contentType: 'application/pdf' }]
    };
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending invoice email:', error);
  }
}

export async function sendSystemGeneratedCredentials(email, name, password) {
  const loginUrl = process.env.FRONTEND_URL || 'http://localhost:5173/login';
  const content = `
    <p>Hello ${name},</p>
    <p>An administrator has created an account for you. You can now access the LittleKG learning portal using the credentials provided below.</p>
    
    <div style="background: #FFF9F2; border: 1px solid #FFE0B2; padding: 25px; border-radius: 12px; margin: 30px 0;">
      <p style="margin: 0 0 10px; font-size: 12px; font-weight: bold; color: #FF9800; text-transform: uppercase;">Login Details</p>
      <p style="margin: 5px 0;"><b>Email:</b> ${email}</p>
      <p style="margin: 5px 0;"><b>Temporary Password:</b> <code style="background: #ffffff; padding: 2px 6px; border: 1px solid #ddd; border-radius: 4px;">${password}</code></p>
    </div>

    <div style="background: #faedeb; padding: 15px; border-radius: 8px; margin-bottom: 30px;">
      <p style="margin: 0; color: #c53030; font-size: 13px; font-weight: bold;">
        Required: You will be asked to change this password upon your first login for security purposes.
      </p>
    </div>

    <div style="text-align: center;">
      <a href="${loginUrl}" style="background-color: #FF9800; color: #ffffff; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">Login to Your Account</a>
    </div>
  `;

  const mailOptions = {
    from: `"LittleKG Team" <${process.env.SMTP_USER}>`,
    to: email,
    subject: 'Access Credentials - LittleKG Learning Portal',
    html: getBaseTemplate('Account Access Ready', content),
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending system credentials email:', error);
    throw error;
  }
}

export async function sendEnquiryNotification(details) {
  const adminEmail = process.env.NOTIFICATION_RECEIVER || 'harikrishnanmirash@gmail.com';
  const content = `
    <p>A new student enquiry has been submitted through the landing page.</p>
    <table style="width: 100%; border-collapse: collapse; margin: 30px 0; border: 1px solid #eeeeee;">
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold; width: 40%;">Child's Name</td><td style="padding: 12px; border: 1px solid #eeeeee;">${details.childName}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Age / Gender</td><td style="padding: 12px; border: 1px solid #eeeeee;">${details.age} Years / ${details.gender}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Parent's Name</td><td style="padding: 12px; border: 1px solid #eeeeee;">${details.parentName}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Phone</td><td style="padding: 12px; border: 1px solid #eeeeee;">${details.parentPhone}</td></tr>
      <tr><td style="padding: 12px; background: #fafafa; border: 1px solid #eeeeee; font-weight: bold;">Email</td><td style="padding: 12px; border: 1px solid #eeeeee;">${details.email}</td></tr>
    </table>
    <div style="padding: 20px; background: #fdfdfd; border: 1px dashed #dddddd; border-radius: 8px;">
      <p style="margin: 0; font-size: 14px; font-weight: bold; color: #888; margin-bottom: 10px;">Message:</p>
      <p style="margin: 0; font-size: 15px;">${details.message || 'No additional notes provided.'}</p>
    </div>
  `;

  const mailOptions = {
    from: `"LittleKG Platform" <${process.env.SMTP_USER}>`,
    to: adminEmail,
    subject: `Enquiry Received: ${details.childName}`,
    html: getBaseTemplate('New Student Enquiry', content),
  };

  try {
    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Error sending enquiry notification:', error);
  }
}
