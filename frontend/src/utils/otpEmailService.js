// Dedicated OTP EmailJS service
const OTP_EMAILJS_CONFIG = {
  SERVICE_ID: 'service_k66izks',
  TEMPLATE_ID: 'template_otp_reset', // We'll create a new template specifically for OTP
  PUBLIC_KEY: '-qZV8wpJQEIVM_NBf'
};

export const sendOTPEmail = async (userEmail, otp) => {
  // Check if EmailJS is available
  if (typeof window === 'undefined' || !window.emailjs) {
    console.error('EmailJS not available');
    return { success: false, error: 'EmailJS not loaded' };
  }

  // Template parameters specifically for OTP email
  const templateParams = {
    to_email: userEmail,
    user_name: userEmail.split('@')[0],
    otp_code: otp,
    expiry_time: '10 minutes',
    app_name: 'GMR Alumni Connect'
  };

  try {
    console.log('Sending OTP email with params:', templateParams);
    
    const response = await window.emailjs.send(
      OTP_EMAILJS_CONFIG.SERVICE_ID,
      OTP_EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams,
      OTP_EMAILJS_CONFIG.PUBLIC_KEY
    );
    
    console.log('OTP email sent successfully:', response);
    return { success: true, response };
  } catch (error) {
    console.error('OTP email sending failed:', error);
    return { success: false, error: error.text || error.message || 'Unknown error' };
  }
};
