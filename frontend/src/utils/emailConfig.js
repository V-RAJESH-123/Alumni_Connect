// EmailJS configuration and service
export const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_k66izks',
  TEMPLATE_ID: 'template_70a8uz7',
  PUBLIC_KEY: '-qZV8wpJQEIVM_NBf'
};

export const sendOTPEmail = async (email, otp) => {
  if (!window.emailjs) {
    throw new Error('EmailJS not loaded');
  }

  // Wait for EmailJS to be fully initialized
  await new Promise(resolve => setTimeout(resolve, 1000));

  const templateParams = {
    user_email: email,
    user_name: email.split('@')[0],
    otp_code: otp,
    to_name: email.split('@')[0],
    to_email: email,
    from_name: 'GMR Alumni Portal',
    reply_to: 'noreply@gmrit.edu.in'
  };

  console.log('EmailJS Config:', EMAILJS_CONFIG);
  console.log('Sending email with params:', templateParams);
  console.log('EmailJS instance:', window.emailjs);

  try {
    const result = await window.emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams,
      EMAILJS_CONFIG.PUBLIC_KEY
    );

    console.log('EmailJS success:', result);
    return result;
  } catch (error) {
    console.error('EmailJS detailed error:', error);
    console.error('Error status:', error.status);
    console.error('Error text:', error.text);
    throw error;
  }
};
