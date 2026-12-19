
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendLoginMail = async (email, userName) => {

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Login Successful",
        html: `
            <h2>Hello ${userName},</h2>
            <p>You have successfully logged into your account.</p>
            <p>If this wasn't you, please secure your account.</p>
            <br/>
            <h3>Thank you!</h3>
        `
    });

};

module.exports = sendLoginMail;
