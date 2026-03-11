const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendBookingConfirmation = async (booking) => {
  try {
    // Format date nicely
    const formattedDate = new Date(booking.travelDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    // Email to client
    await transporter.sendMail({
      from: '"AdventureGo" <hello@adventurego.co.ke>',
      to: booking.email,
      subject: 'Your AdventureGo Booking Confirmation',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #2ecc71, #27ae60); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Adventure<span style="font-weight: 300;">Go</span></h1>
            <p style="color: white; margin: 10px 0 0; opacity: 0.9;">Your East African Adventure Awaits!</p>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <h2 style="color: #2ecc71; margin-top: 0;">Booking Received!</h2>
            <p style="color: #333; line-height: 1.6;">Hi <strong>${booking.firstName}</strong>,</p>
            <p style="color: #333; line-height: 1.6;">Thank you for choosing AdventureGo! We've received your booking request and here's what you told us:</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2ecc71;">
              <h3 style="color: #2ecc71; margin-top: 0; border-bottom: 1px solid #eee; padding-bottom: 10px;">Booking Summary</h3>
              
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; color: #666;">Destination:</td>
                  <td style="padding: 8px 0; font-weight: bold;">${booking.destination}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">Travel Date:</td>
                  <td style="padding: 8px 0; font-weight: bold;">${formattedDate}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">Travelers:</td>
                  <td style="padding: 8px 0; font-weight: bold;">${booking.numberOfAdults} Adults, ${booking.numberOfChildren} Children</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">Total Estimate:</td>
                  <td style="padding: 8px 0; font-weight: bold; color: #2ecc71;">$${booking.totalPrice}</td>
                </tr>
              </table>
              
              ${booking.specialRequests ? `
                <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #eee;">
                  <p style="color: #666; margin: 0 0 5px;"><strong>Special Requests:</strong></p>
                  <p style="color: #333; margin: 0; font-style: italic;">${booking.specialRequests}</p>
                </div>
              ` : ''}
            </div>
            
            <div style="background: #e8f5e9; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #2ecc71; margin-top: 0;">What Happens Next?</h3>
              <ol style="color: #333; line-height: 1.8; margin-bottom: 0; padding-left: 20px;">
                <li>Our adventure expert will review your request within 24 hours</li>
                <li>We'll contact you to confirm availability and finalize details</li>
                <li>Once confirmed, we'll send you a detailed itinerary and payment options</li>
              </ol>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666; margin-bottom: 5px;">Have questions? Contact us anytime:</p>
              <p style="color: #333; margin: 5px 0;">
                <strong>Email:</strong> hello@adventurego.co.ke<br>
                <strong>Phone:</strong> +254 711 480 765
              </p>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #999; font-size: 12px;">
              <p>This is a booking confirmation request, not a final confirmation. We'll be in touch soon!</p>
              <p>&copy; ${new Date().getFullYear()} AdventureGo East Africa. All rights reserved.</p>
            </div>
          </div>
        </div>
      `
    });

    // Email to admin
    await transporter.sendMail({
      from: '"AdventureGo Bookings" <hello@adventurego.co.ke>',
      to: 'hello@adventurego.co.ke',
      subject: 'New Booking Request Received!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #2ecc71; padding: 20px; text-align: center; border-radius: 10px 10px 0 0;">
            <h2 style="color: white; margin: 0;">New Booking Request</h2>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px;">
            <h3 style="color: #2ecc71; margin-top: 0;">Customer Details</h3>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px; background: #fff;"><strong>Name:</strong></td>
                <td style="padding: 8px; background: #fff;">${booking.firstName} ${booking.lastName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #f9f9f9;"><strong>Email:</strong></td>
                <td style="padding: 8px; background: #f9f9f9;">${booking.email}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #fff;"><strong>Phone:</strong></td>
                <td style="padding: 8px; background: #fff;">${booking.phone}</td>
              </tr>
            </table>
            
            <h3 style="color: #2ecc71;">Booking Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; background: #fff;"><strong>Destination:</strong></td>
                <td style="padding: 8px; background: #fff;">${booking.destination}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #f9f9f9;"><strong>Tour Type:</strong></td>
                <td style="padding: 8px; background: #f9f9f9;">${booking.tourType || 'Not specified'}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #fff;"><strong>Travel Date:</strong></td>
                <td style="padding: 8px; background: #fff;">${booking.travelDate}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #f9f9f9;"><strong>Adults:</strong></td>
                <td style="padding: 8px; background: #f9f9f9;">${booking.numberOfAdults}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #fff;"><strong>Children:</strong></td>
                <td style="padding: 8px; background: #fff;">${booking.numberOfChildren}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background: #f9f9f9;"><strong>Total Price:</strong></td>
                <td style="padding: 8px; background: #f9f9f9; font-weight: bold; color: #2ecc71;">$${booking.totalPrice}</td>
              </tr>
            </table>
            
            ${booking.specialRequests ? `
              <div style="margin-top: 20px; padding: 15px; background: #fff3cd; border-left: 4px solid #ffc107; border-radius: 4px;">
                <h4 style="margin: 0 0 10px; color: #856404;">Special Requests:</h4>
                <p style="margin: 0; color: #856404;">${booking.specialRequests}</p>
              </div>
            ` : ''}
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
              <a href="http://localhost:5000/api/bookings/${booking._id}" style="background: #2ecc71; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; display: inline-block;">View in Dashboard</a>
            </div>
          </div>
        </div>
      `
    });
    
    console.log('Emails sent successfully for booking:', booking._id);
    
  } catch (error) {
    console.error('Error sending emails:', error);
    throw error;
  }
};

module.exports = { sendBookingConfirmation };