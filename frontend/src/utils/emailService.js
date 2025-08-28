// EmailJS configuration - Using existing template
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_k66izks',
  TEMPLATE_ID: 'template_70a8uz7', // Your existing "Password Reset Request" template
  PUBLIC_KEY: '-qZV8wpJQEIVM_NBf'
};

// Initialize EmailJS when the script loads
const initializeEmailJS = () => {
  if (typeof window !== 'undefined' && window.emailjs) {
    window.emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    console.log('EmailJS initialized successfully');
    return true;
  } else {
    console.error('EmailJS not loaded');
    return false;
  }
};

// Try to initialize immediately, or wait for DOM load
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeEmailJS);
  } else {
    initializeEmailJS();
  }
}

export const sendOTPEmail = async (userEmail, otp) => {
  // Check if EmailJS is available
  if (typeof window === 'undefined' || !window.emailjs) {
    console.error('EmailJS not available');
    return { success: false, error: 'EmailJS not loaded' };
  }

  // Use exact template parameters from EmailJS template screenshot
  const templateParams = {
    user_name: userEmail.split('@')[0], // {{user_name}} from template
    app_name: 'GMR Alumni Connect',     // {{app_name}} from template
    expiry_minutes: '10',               // {{expiry_minutes}} from template
    otp_code: otp                       // {{otp_code}} from template
  };

  try {
    console.log('Sending OTP email with params:', templateParams);
    console.log('EmailJS Config:', EMAILJS_CONFIG);
    console.log('EmailJS available?', !!window.emailjs);
    
    // Wait a moment for EmailJS to be ready
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const response = await window.emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );
    
    console.log('OTP email sent successfully:', response);
    return { success: true, response };
  } catch (error) {
    console.error('OTP email sending failed:', error);
    console.error('Error details:', error);
    console.error('Error type:', typeof error);
    console.error('Error status:', error.status);
    console.error('Error text:', error.text);
    return { success: false, error: error.text || error.message || 'Unknown error' };
  }
};