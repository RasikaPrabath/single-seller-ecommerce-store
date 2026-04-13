import nodemailer from 'nodemailer'

/**
 * Email Service
 * Handles email sending using Nodemailer
 */

// Configure email transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

// Send welcome email
export const sendWelcomeEmail = async (email, name) => {
  // TODO: Implement send welcome email
  // transporter.sendMail({ to, subject, html: template })

  console.log(`Welcome email sent to ${email}`)
}

// Send password reset email
export const sendPasswordResetEmail = async (email, resetLink) => {
  // TODO: Implement send password reset email

  console.log(`Password reset email sent to ${email}`)
}

// Send order confirmation email
export const sendOrderConfirmationEmail = async (email, orderData) => {
  // TODO: Implement send order confirmation email

  console.log(`Order confirmation email sent to ${email}`)
}

// Send order status update email
export const sendOrderStatusEmail = async (email, orderData, status) => {
  // TODO: Implement send order status email

  console.log(`Order status email sent to ${email}`)
}

export const emailService = {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusEmail,
}

export default emailService
