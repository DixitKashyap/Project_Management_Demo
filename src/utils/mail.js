import Mailgen from "mailgen";
import nodemailer from 'nodemailer';

const sendEmail = async (options) =>{
   const mailGenerator =  new Mailgen({
        theme:"default",
        product:{
            name:"Task Manager",
            link:"https://taskmanagerlink.com" // Example not real
        }
    });

    // mailGenerator.generatePlaintext === use this if the client does not support HTML

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);
    const emailHtml = mailGenerator.generate(options.mailgenContent);

const transport = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS // Replace the asterisks with the real characters
        },
        logger: true   // This logs the SMTP traffic
});
    
    const mail = {
        from:"mail.taskmanage@example.com",
        to:options.email,
        subject:options.subject,
        text:emailTextual,
        html:emailHtml,
    }

    try{
        await transport.sendMail(mail)
        console.log("mail sent")
    }catch(error){
        console.error('Error Occured While Sending Email',error);
    }
}



const emailVerificationMailgenContent = (username,verificationUrl) =>{
    return {
        body:{
            name:username,
            intro:"Welcome to our App! we'are excited to have you onboard.",
            action : {
                instruction: "To verify your email please click on the following button",
                button: {
                    color:"#1aae5a",
                    text:"Verify your email",
                    link:verificationUrl,
                },
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help",
        }
    }
}

const forgotPasswordMailgenContent = (username,passwordResetUrl) =>{
    return {
        body:{
            name:username,
            intro:"We got a request to reset the password of your account",
            action : {
                instruction: "To reset your password click on the following button or link",
                button: {
                    color:"#22BC66",
                    text:"Reset Password",
                    link:passwordResetUrl,
                },
            },
            outro: "Need help, or have questions? Just reply to this email, we'd love to help", 
        }
    }
}


export {
    emailVerificationMailgenContent,
    forgotPasswordMailgenContent,
    sendEmail,
}