export const getEmailTemplate = (type: string, userName: string, platformName = "ChatManager") => {
  const templates: Record<string, { subject: string; html: string }> = {
    "7-days": {
      subject: `⏳ Your Free Trial ends in 7 days!`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Trial Reminder</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; max-width: 100%; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center;">
              <h1 style="margin: 0; color: #3b82f6; font-size: 28px; font-weight: 700;">${platformName}</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 0 40px 40px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 24px; font-weight: 600;">Hi ${userName}! 👋</h2>
              
              <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6;">
                Your free trial of <strong>${platformName}</strong> will end in <strong style="color: #f59e0b;">7 days</strong>.
              </p>
              
              <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6;">
                You're currently enjoying amazing features like:
              </p>
              
              <ul style="margin: 0 0 30px; padding-left: 20px; color: #4b5563; font-size: 16px; line-height: 1.8;">
                <li>✅ Automated customer replies</li>
                <li>✅ Complete order management dashboard</li>
                <li>✅ Real-time analytics and insights</li>
                <li>✅ Payment reminder automation</li>
              </ul>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="display: inline-block; padding: 16px 40px; background-color: #3b82f6; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px;">
                  Upgrade Now
                </a>
              </div>
              
              <p style="margin: 30px 0 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Questions? <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/support" style="color: #3b82f6; text-decoration: none;">Contact Support</a> | 
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="color: #3b82f6; text-decoration: none;">View Pricing</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 20px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © 2024 ${platformName}. All rights reserved.<br>
                <a href="#" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `
    },
    
    "3-days": {
      subject: `Don't lose your sales automation – Only 3 days left!`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Trial Reminder</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; max-width: 100%; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center;">
              <div style="display: inline-block; padding: 12px 24px; background-color: #fef3c7; border-radius: 20px; margin-bottom: 20px;">
                <span style="color: #f59e0b; font-weight: 700; font-size: 14px;">⚠️ URGENT: 3 Days Left</span>
              </div>
              <h1 style="margin: 0; color: #3b82f6; font-size: 28px; font-weight: 700;">${platformName}</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 0 40px 40px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 24px; font-weight: 600;">Don't Let Your Progress Stop, ${userName}!</h2>
              
              <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6;">
                Your free trial ends in just <strong style="color: #f59e0b;">3 days</strong>. Without upgrading, you'll lose access to:
              </p>
              
              <div style="background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 20px; margin: 20px 0; border-radius: 4px;">
                <ul style="margin: 0; padding-left: 20px; color: #991b1b; font-size: 15px; line-height: 1.8;">
                  <li>❌ Unlimited customer conversations</li>
                  <li>❌ Automated order management</li>
                  <li>❌ Smart payment reminders</li>
                  <li>❌ Bulk messaging campaigns</li>
                  <li>❌ Advanced analytics dashboard</li>
                </ul>
              </div>
              
              <p style="margin: 20px 0; color: #4b5563; font-size: 16px; line-height: 1.6;">
                Keep growing your business with the tools that matter most. Upgrade today and continue your momentum! 🚀
              </p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="display: inline-block; padding: 18px 48px; background-color: #f59e0b; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 18px; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);">
                  Upgrade Today and Keep Growing
                </a>
              </div>
              
              <p style="margin: 30px 0 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="color: #3b82f6; text-decoration: none;">View All Plans</a> | 
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/support" style="color: #3b82f6; text-decoration: none;">Contact Support</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 20px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © 2024 ${platformName}. All rights reserved.<br>
                <a href="#" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `
    },
    
    "1-day": {
      subject: `🚀 Last chance! Free Trial ends tomorrow`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Trial Reminder</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; max-width: 100%; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.15);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); border-radius: 8px 8px 0 0;">
              <div style="display: inline-block; padding: 16px 32px; background-color: #fef3c7; border-radius: 24px; margin-bottom: 20px;">
                <span style="color: #dc2626; font-weight: 800; font-size: 16px;">🔥 FINAL NOTICE: 1 DAY LEFT!</span>
              </div>
              <h1 style="margin: 0; color: #ffffff; font-size: 32px; font-weight: 700;">${platformName}</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 26px; font-weight: 700; text-align: center;">Last Chance, ${userName}! ⏰</h2>
              
              <p style="margin: 0 0 20px; color: #4b5563; font-size: 18px; line-height: 1.6; text-align: center; font-weight: 600;">
                Your free trial ends <span style="color: #dc2626;">tomorrow</span>!
              </p>
              
              <div style="background: linear-gradient(135deg, #fee2e2 0%, #fef3c7 100%); border-radius: 8px; padding: 24px; margin: 30px 0; text-align: center;">
                <p style="margin: 0 0 15px; color: #991b1b; font-size: 16px; font-weight: 600;">
                  🎁 Special Offer - Limited Time!
                </p>
                <p style="margin: 0; color: #4b5563; font-size: 20px; font-weight: 700;">
                  Upgrade now and get <span style="color: #dc2626; font-size: 24px;">20% OFF</span> your first month!
                </p>
              </div>
              
              <p style="margin: 20px 0; color: #4b5563; font-size: 16px; line-height: 1.6;">
                Don't miss out on:
              </p>
              
              <table role="presentation" style="width: 100%; margin: 20px 0;">
                <tr>
                  <td style="padding: 12px; background-color: #f0f9ff; border-radius: 6px; margin-bottom: 8px;">
                    <span style="color: #3b82f6; font-weight: 600;">✨ Unlimited Conversations</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px; background-color: #f0fdf4; border-radius: 6px; margin-bottom: 8px;">
                    <span style="color: #10b981; font-weight: 600;">📊 Advanced Analytics</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px; background-color: #fef3c7; border-radius: 6px; margin-bottom: 8px;">
                    <span style="color: #f59e0b; font-weight: 600;">🔔 Smart Automation</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 12px; background-color: #fce7f3; border-radius: 6px;">
                    <span style="color: #ec4899; font-weight: 600;">💬 Priority Support</span>
                  </td>
                </tr>
              </table>
              
              <div style="text-align: center; margin: 40px 0;">
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="display: inline-block; padding: 20px 56px; background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%); color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: 700; font-size: 20px; box-shadow: 0 8px 20px rgba(59, 130, 246, 0.4); transition: transform 0.2s;">
                  Upgrade Now & Save 20%
                </a>
                <p style="margin: 15px 0 0; color: #6b7280; font-size: 13px;">
                  Offer expires in 24 hours
                </p>
              </div>
              
              <p style="margin: 30px 0 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Have questions? <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/support" style="color: #3b82f6; text-decoration: none; font-weight: 600;">We're here to help!</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 20px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © 2024 ${platformName}. All rights reserved.<br>
                <a href="#" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `
    },
    
    "expired": {
      subject: `❌ Your Free Trial has ended`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Trial Expired</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; max-width: 100%; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center;">
              <div style="display: inline-block; padding: 20px; background-color: #fee2e2; border-radius: 50%; margin-bottom: 20px;">
                <span style="font-size: 48px;">❌</span>
              </div>
              <h1 style="margin: 0; color: #3b82f6; font-size: 28px; font-weight: 700;">${platformName}</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 0 40px 40px;">
              <h2 style="margin: 0 0 20px; color: #dc2626; font-size: 24px; font-weight: 700; text-align: center;">Your Free Trial Has Ended</h2>
              
              <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6; text-align: center;">
                Hi ${userName},
              </p>
              
              <p style="margin: 0 0 30px; color: #4b5563; font-size: 16px; line-height: 1.6;">
                Your free trial of <strong>${platformName}</strong> has ended. Your account services are currently <strong style="color: #dc2626;">paused</strong> until you upgrade to a paid plan.
              </p>
              
              <div style="background-color: #fef2f2; border: 2px solid #fecaca; border-radius: 8px; padding: 20px; margin: 30px 0;">
                <p style="margin: 0 0 15px; color: #991b1b; font-weight: 700; font-size: 16px;">
                  ⚠️ Services Currently Restricted:
                </p>
                <ul style="margin: 0; padding-left: 20px; color: #991b1b; font-size: 15px; line-height: 1.8;">
                  <li>Customer conversation management</li>
                  <li>Order processing and tracking</li>
                  <li>Automated payment reminders</li>
                  <li>Broadcast messaging</li>
                  <li>Analytics and reports</li>
                </ul>
              </div>
              
              <p style="margin: 20px 0 30px; color: #4b5563; font-size: 16px; line-height: 1.6; text-align: center;">
                Restore full access now by choosing a plan that fits your needs.
              </p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="display: inline-block; padding: 18px 48px; background-color: #dc2626; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 18px; box-shadow: 0 4px 12px rgba(220, 38, 38, 0.3);">
                  Choose a Plan & Continue
                </a>
              </div>
              
              <p style="margin: 30px 0 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Need help choosing? <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/support" style="color: #3b82f6; text-decoration: none; font-weight: 600;">Contact our team</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 20px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © 2024 ${platformName}. All rights reserved.<br>
                <a href="#" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `
    },
    
    "reactivate": {
      subject: `We miss you – Reactivate your account today!`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>We Miss You</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f9fafb;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 600px; max-width: 100%; background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center;">
              <div style="display: inline-block; padding: 20px; background-color: #dbeafe; border-radius: 50%; margin-bottom: 20px;">
                <span style="font-size: 48px;">💙</span>
              </div>
              <h1 style="margin: 0; color: #3b82f6; font-size: 28px; font-weight: 700;">${platformName}</h1>
            </td>
          </tr>
          
          <!-- Body -->
          <tr>
            <td style="padding: 0 40px 40px;">
              <h2 style="margin: 0 0 20px; color: #1f2937; font-size: 24px; font-weight: 700; text-align: center;">We Miss You, ${userName}! 💙</h2>
              
              <p style="margin: 0 0 20px; color: #4b5563; font-size: 16px; line-height: 1.6; text-align: center;">
                It's been a while since we've seen you. We'd love to help you grow your business again!
              </p>
              
              <div style="background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); border-radius: 8px; padding: 30px; margin: 30px 0; text-align: center;">
                <p style="margin: 0 0 15px; color: #1e40af; font-size: 18px; font-weight: 700;">
                  🎉 Special Welcome Back Offer!
                </p>
                <p style="margin: 0; color: #1f2937; font-size: 28px; font-weight: 800;">
                  Get <span style="color: #3b82f6;">10% OFF</span> your first month
                </p>
                <p style="margin: 10px 0 0; color: #4b5563; font-size: 14px;">
                  Use code: <strong style="font-family: monospace; background-color: #ffffff; padding: 4px 8px; border-radius: 4px;">WELCOME10</strong>
                </p>
              </div>
              
              <p style="margin: 20px 0; color: #4b5563; font-size: 16px; line-height: 1.6;">
                Reactivate your account today and get back to:
              </p>
              
              <table role="presentation" style="width: 100%; margin: 20px 0;">
                <tr>
                  <td style="padding: 10px 0;">
                    <span style="color: #10b981; font-size: 20px; margin-right: 8px;">✅</span>
                    <span style="color: #4b5563; font-size: 16px;">Managing customer conversations effortlessly</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0;">
                    <span style="color: #10b981; font-size: 20px; margin-right: 8px;">✅</span>
                    <span style="color: #4b5563; font-size: 16px;">Automating order processing and tracking</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0;">
                    <span style="color: #10b981; font-size: 20px; margin-right: 8px;">✅</span>
                    <span style="color: #4b5563; font-size: 16px;">Sending smart payment reminders</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0;">
                    <span style="color: #10b981; font-size: 20px; margin-right: 8px;">✅</span>
                    <span style="color: #4b5563; font-size: 16px;">Growing with broadcast messaging</span>
                  </td>
                </tr>
              </table>
              
              <div style="text-align: center; margin: 40px 0;">
                <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/billing" style="display: inline-block; padding: 18px 48px; background-color: #3b82f6; color: #ffffff; text-decoration: none; border-radius: 8px; font-weight: 700; font-size: 18px; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);">
                  Reactivate Now & Save 10%
                </a>
                <p style="margin: 15px 0 0; color: #6b7280; font-size: 13px;">
                  Limited time offer
                </p>
              </div>
              
              <p style="margin: 30px 0 0; color: #6b7280; font-size: 14px; line-height: 1.6; text-align: center;">
                Questions about reactivating? <a href="${process.env.VITE_SUPABASE_URL || 'https://your-app.com'}/support" style="color: #3b82f6; text-decoration: none; font-weight: 600;">We're here to help!</a>
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 20px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                © 2024 ${platformName}. All rights reserved.<br>
                <a href="#" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `
    }
  };

  return templates[type] || templates["7-days"];
};
