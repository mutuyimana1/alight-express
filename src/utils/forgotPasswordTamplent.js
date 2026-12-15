
function ForgotPasswordTamplent({ from, userInfo, resetLink }) {
  return {
    from: from,
    to: userInfo.email,
    subject: "Password Reset Request - Express App",

    html: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset Request</title>
    </head>

    <body style="
        margin: 0;
        padding: 30px 10px;
        background-color: #f4f6f9;
        font-family: Arial, sans-serif;
    ">

        <div style="
            max-width: 600px;
            margin: auto;
            background-color: #ffffff;
            border-radius: 10px;
            overflow: hidden;
            border: 1px solid #e5e7eb;
        ">

            <!-- Header -->
            <div style="
                background-color: #055a76;
                padding: 25px;
                text-align: center;
                color: white;
            ">
                <h1 style="margin: 0; font-size: 24px;">
                    Express App
                </h1>

                <p style="margin-bottom: 0; font-size: 14px;">
                    Account Security Notification
                </p>
            </div>

            <!-- Main Content -->
            <div style="padding: 30px; color: #333333;">

                <h2 style="color: #055a76;">
                    Hello ${userInfo.fullName},
                </h2>

                <p style="font-size: 15px; line-height: 1.7;">
                    We received a request to reset your password
                    for your Express App account.
                </p>

                <p style="font-size: 15px; line-height: 1.7;">
                    If you made this request, click the button below
                    to create a new password and regain access to
                    your account.
                </p>

                <!-- Notification Box -->
                <div style="
                    background-color: #f0f9ff;
                    border-left: 4px solid #055a76;
                    padding: 18px;
                    margin: 25px 0;
                    border-radius: 5px;
                ">

                    <h3 style="margin-top: 0; color: #055a76;">
                        Password Reset Request
                    </h3>

                    <p style="margin-bottom: 0; line-height: 1.6;">
                        This password reset link is valid for
                        ${userInfo.resetTokenExpiration} minutes. For your security, it can only
                        be used once.
                    </p>
                </div>

                <!-- Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${resetLink}"
                       style="
                        display: inline-block;
                        background-color: #055a76;
                        color: #ffffff;
                        padding: 14px 28px;
                        text-decoration: none;
                        border-radius: 6px;
                        font-weight: bold;
                        font-size: 15px;
                    ">
                        Reset My Password
                    </a>
                </div>

                <!-- Alternative Link -->
                <p style="font-size: 13px; line-height: 1.6; color: #666666;">
                    If the button doesn't work, copy and paste
                    the following link into your browser:
                </p>

                <p style="
                    font-size: 13px;
                    word-break: break-all;
                    color: #055a76;
                ">
                    <a href="${resetLink}" style="color: #055a76;">
                        ${resetLink}
                    </a>
                </p>

                <p style="font-size: 14px; line-height: 1.6;">
                    If you did not request a password reset,
                    please ignore this email. Your password will
                    remain unchanged.
                </p>

                <p style="font-size: 14px;">
                    Best regards,<br>
                    <strong>Express App Team</strong>
                </p>

            </div>

            <!-- Footer -->
            <div style="
                background-color: #f4f6f9;
                padding: 20px;
                text-align: center;
                color: #777777;
                font-size: 12px;
            ">
                <p>
                    This is an automated security notification.
                    Please do not reply to this email.
                </p>

                <p>&copy; 2026 Express App. All rights reserved.</p>
            </div>

        </div>

    </body>
    </html>
    `
  };
}

export default ForgotPasswordTamplent;
