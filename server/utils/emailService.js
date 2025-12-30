const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

const sendQuoteEmail = async (quote, user, language = 'fr') => {
  try {
    const transporter = createTransporter();

    const subject = language === 'fr' 
      ? `Votre devis ${quote.quoteNumber} - FFG Robot Café`
      : `Your quote ${quote.quoteNumber} - FFG Robot Café`;

    const html = language === 'fr' ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00ff00;">Bonjour ${user.name},</h2>
        <p>Votre devis <strong>${quote.quoteNumber}</strong> a été généré avec succès.</p>
        <p><strong>Montant total:</strong> €${quote.totalAmount.toFixed(2)}</p>
        <p>Ce devis est valide jusqu'au ${new Date(quote.validUntil).toLocaleDateString('fr-FR')}.</p>
        <p>Nous vous contacterons prochainement pour finaliser votre commande.</p>
        <p>Cordialement,<br>L'équipe FFG Robot Café</p>
      </div>
    ` : `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #00ff00;">Hello ${user.name},</h2>
        <p>Your quote <strong>${quote.quoteNumber}</strong> has been generated successfully.</p>
        <p><strong>Total amount:</strong> €${quote.totalAmount.toFixed(2)}</p>
        <p>This quote is valid until ${new Date(quote.validUntil).toLocaleDateString('en-US')}.</p>
        <p>We will contact you soon to finalize your order.</p>
        <p>Best regards,<br>The FFG Robot Café Team</p>
      </div>
    `;

    await transporter.sendMail({
      from: `"FFG Robot Café" <${process.env.EMAIL_USER}>`,
      to: user.email,
      subject,
      html
    });

    return true;
  } catch (error) {
    console.error('Erreur envoi email devis:', error);
    return false;
  }
};

const sendAutoReplyEmail = async (contact, language = 'fr') => {
  try {
    const transporter = createTransporter();

    const subject = language === 'fr'
      ? 'Merci pour votre message - FFG Robot Café'
      : 'Thank you for your message - FFG Robot Café';

    const html = language === 'fr' ? `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #000; color: #00ff00; padding: 20px;">
        <h2 style="color: #00ff00;">Bonjour ${contact.name},</h2>
        <p>Nous avons bien reçu votre message concernant : <strong>${contact.subject}</strong></p>
        <p>Notre équipe vous répondra dans les plus brefs délais.</p>
        <p>En attendant, n'hésitez pas à consulter notre catalogue de machines robot café.</p>
        <p style="margin-top: 30px;">Cordialement,<br><strong style="color: #00ff00;">L'équipe FFG Robot Café</strong></p>
      </div>
    ` : `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #000; color: #00ff00; padding: 20px;">
        <h2 style="color: #00ff00;">Hello ${contact.name},</h2>
        <p>We have received your message regarding: <strong>${contact.subject}</strong></p>
        <p>Our team will get back to you as soon as possible.</p>
        <p>In the meantime, feel free to browse our robot café machine catalog.</p>
        <p style="margin-top: 30px;">Best regards,<br><strong style="color: #00ff00;">The FFG Robot Café Team</strong></p>
      </div>
    `;

    await transporter.sendMail({
      from: `"FFG Robot Café" <${process.env.EMAIL_USER}>`,
      to: contact.email,
      subject,
      html
    });

    // Marquer comme auto-répondu
    contact.autoReplied = true;
    await contact.save();

    return true;
  } catch (error) {
    console.error('Erreur envoi email auto-réponse:', error);
    return false;
  }
};

module.exports = { sendQuoteEmail, sendAutoReplyEmail };

