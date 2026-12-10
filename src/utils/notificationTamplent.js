function NotificationTamplent ({from,userInfo}){
    return {
    from: from,
    to: userInfo.email,
    subject: 'New Image Uploaded - Express App',

    html: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Image Notification</title>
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
                    Application Notification
                </p>
            </div>

            <!-- Main Content -->
            <div style="padding: 30px; color: #333333;">

                <h2 style="color: #055a76;">
                    Hello ${userInfo.fullName},
                </h2>

                <p style="font-size: 15px; line-height: 1.7;">
                    We're pleased to inform you that a new image
                    has been successfully uploaded to our application.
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
                        New Image Uploaded!
                    </h3>

                    <p style="margin-bottom: 0; line-height: 1.6;">
                        A new image is now available on the Express App.
                        Visit the application to view the latest update.
                    </p>
                </div>

                <!-- Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="https://your-application-url.com"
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
                        View Application
                    </a>
                </div>

                <p style="font-size: 14px; line-height: 1.6;">
                    Thank you for being part of our platform.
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
                    This is an automated notification.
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

export default NotificationTamplent