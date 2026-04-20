import { supabase } from '../config/supabase.js';
import { sendTeamAlert, sendUserConfirmation } from '../utils/sendEmail.js';
import { validationResult } from 'express-validator';

export const bookDemo = async (req, res) => {
  // 1. Check for validation errors from the middleware
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  try {
    // 2. Extract data from the request body
    // Ensure these keys match the names in your React state
    const { full_name, college_name, role, work_email, phone_number, student_strength } = req.body;

    // 3. Insert into Supabase
    // This replaces the "new DemoLead" and "newLead.save()" code
    const { error } = await supabase
      .from('demo_requests')
      .insert([
        {
          full_name,
          college_name,
          role,
          work_email,
          phone_number,
          student_strength,
        }
      ]);

    if (error) {
      console.error('Supabase Error:', error);
      throw error;
    }

    // 4. Trigger Emails (Fire and forget)
    sendTeamAlert(req.body).catch(console.error);
    sendUserConfirmation(full_name, work_email).catch(console.error);

    return res.status(201).json({ success: true, message: 'Demo booked successfully' });

  } catch (error) {
    console.error('Error booking demo:', error);
    return res.status(500).json({ success: false, message: 'Server error while booking demo' });
  }
};