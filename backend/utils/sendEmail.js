import axios from 'axios';

export const sendTeamAlert = async (leadData) => {
  // Use the exact keys that match your req.body
  const {
    full_name,
    college_name,
    role,
    work_email,
    phone_number,
    student_strength
  } = leadData;

  const brevoData = {
    sender: { name: "PlaceCore Admin", email: "admin@placecore.in" },
    to: [{ email: 'placecore2026@gmail.com', name: "PlaceCore Team" }],
    subject: `New Demo Request — ${college_name} | ${role}`,
    htmlContent: `
      <h2>New Demo Request</h2>
      <table border="1" cellpadding="10" cellspacing="0" style="border-collapse: collapse; width: 100%;">
        <tr><td><strong>Name</strong></td><td>${full_name}</td></tr>
        <tr><td><strong>College</strong></td><td>${college_name}</td></tr>
        <tr><td><strong>Role</strong></td><td>${role}</td></tr>
        <tr><td><strong>Email</strong></td><td>${work_email}</td></tr>
        <tr><td><strong>Phone</strong></td><td>${phone_number}</td></tr>
        <tr><td><strong>Student Strength</strong></td><td>${student_strength}</td></tr>
        <tr><td><strong>Submitted At</strong></td><td>${new Date().toLocaleString()}</td></tr>
      </table>
    `
  };

  try {
    await axios.post('https://api.brevo.com/v3/smtp/email', brevoData, {
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json'
      }
    });
    console.log('Team alert email sent successfully via Brevo.');
  } catch (error) {
    console.error("Brevo Mail Error (Team Alert):", error.response ? error.response.data : error.message);
  }
};

export const sendUserConfirmation = async (userName, userEmail) => {
  try {
    const brevoData = {
      sender: { name: "PlaceCore Team", email: "admin@placecore.in" },
      to: [{ email: userEmail, name: userName }],
      subject: "Your PlaceCore Demo is Confirmed",
      // This htmlContent property replaces the need for templateId
      htmlContent: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #2c3e50;">Hi ${userName},</h2>
          <p>Thank you for reaching out to PlaceCore!</p>
          <p>We have successfully received your request for a demo. Our team is reviewing your details, and <strong>we will reach out to you within 24 hours</strong> to schedule your session.</p>
          <br>
          <p>Best regards,<br>
          <strong>The PlaceCore Team</strong></p>
        </div>
      `
    };

    await axios.post('https://api.brevo.com/v3/smtp/email', brevoData, {
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'content-type': 'application/json'
      }
    });

    console.log(`User confirmation email sent to ${userEmail} via Brevo`);

  } catch (error) {
    console.error("Brevo Mail Error (Confirmation):", error.response ? error.response.data : error.message);
  }
};