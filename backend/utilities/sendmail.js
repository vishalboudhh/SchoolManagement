import nodemailer from "nodemailer";

export const mail = async (email, otp) => {
  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
      }
    });

    await transport.sendMail({
      from: `"School Management System" <${process.env.MAIL_USER}>`,
      to: email,
      subject: "OTP Verification",
      html: `
        <div style="max-width:600px;margin:0 auto;font-family:Arial,Helvetica,sans-serif;background:#f4f6f8;padding:20px;">
          
          <div style="background:#ffffff;border-radius:8px;padding:30px;text-align:center;">
            
            <h2 style="color:#2c3e50;margin-bottom:10px;">OTP Verification</h2>
            
            <p style="font-size:15px;color:#555;">
              Hello,
            </p>

            <p style="font-size:15px;color:#555;">
              Use the OTP below to complete your verification process:
            </p>

            <div style="margin:25px 0;">
              <span style="
                display:inline-block;
                font-size:28px;
                letter-spacing:6px;
                font-weight:bold;
                color:#ffffff;
                background:#4f46e5;
                padding:12px 24px;
                border-radius:6px;">
                ${otp}
              </span>
            </div>

            <p style="font-size:14px;color:#777;">
              This OTP is valid for <b>6 minutes</b>.
              Please do not share this code with anyone.
            </p>

            <p style="font-size:14px;color:#999;margin-top:20px;">
              If you did not request this verification, please ignore this email.
            </p>

            <hr style="border:none;border-top:1px solid #eee;margin:30px 0;" />

            <p style="font-size:13px;color:#999;">
              Regards,<br/>
              <b>School Management System Team</b><br/>
              Vishal
            </p>
          </div>
        </div>
      `
    });

  } catch (error) {
    console.error("Error in nodemailer:", error);
    throw error; // important for controller handling
  }
};
