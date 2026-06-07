import { Resend } from 'resend';

const resend = new Resend('process.env.EMAIL_KEY');
const sendOtpEmail = async(email,otp)=>{

 await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'abcode1024@gmail.com',
      subject: 'Hello World',
      html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
    });
}
export{sendOtpEmail}