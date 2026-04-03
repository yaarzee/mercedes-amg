// ==================== ZAPIER WEBHOOK INTEGRATION ====================
// 
// HOW TO SET UP:
// 1. Go to https://zapier.com and create a free account
// 2. Create a new Zap for each automation you want
// 3. Choose "Webhooks by Zapier" as the trigger → "Catch Hook"
// 4. Copy the webhook URL Zapier gives you
// 5. Paste it below in the corresponding WEBHOOK_URLS entry
// 6. In Zapier, connect the trigger to your desired action:
//    - Gmail/Outlook → Send email
//    - Google Sheets → Add row
//    - Slack → Send message  
//    - Google Calendar → Create event
//    - Twilio → Send SMS
//    - WhatsApp → Send notification
//
// After pasting your webhook URLs, rebuild and redeploy:
//   npm run build && firebase deploy --only hosting
// ====================================================================

const WEBHOOK_URLS = {
    NEW_USER_SIGNUP:     'https://hook.eu1.make.com/iq34f26i04vvya3hiqhbfasmf82srwfn',
    TEST_DRIVE_BOOKING:  'https://hook.eu1.make.com/rejllak5ga9bdygyvbihvyuulk2to33e',
    CONTACT_MESSAGE:     'https://hook.eu1.make.com/m2l7unvaz9mq2hzynbl3t0kwdh1y426b',
};

/**
 * Sends data to a Zapier webhook (fire-and-forget, non-blocking)
 * Won't throw errors — automations should never break the main app
 */
const sendToZapier = async (webhookUrl, data) => {
    if (!webhookUrl) {
        console.log('[Zapier] Webhook URL not configured, skipping.');
        return false;
    }

    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...data,
                timestamp: new Date().toISOString(),
                source: 'Mercedes-AMG Website',
            }),
        });

        if (response.ok) {
            console.log('[Zapier] Webhook sent successfully.');
            return true;
        } else {
            console.warn('[Zapier] Webhook failed:', response.status);
            return false;
        }
    } catch (error) {
        // Silently fail — never break the main user flow
        console.warn('[Zapier] Webhook error:', error.message);
        return false;
    }
};

// ==================== AUTOMATION TRIGGERS ====================

/**
 * Trigger: New user signs up (email or Google)
 * Suggested Zapier actions:
 *   → Send welcome email (Gmail/Outlook)
 *   → Add to Google Sheets (lead tracking)
 *   → Post to Slack (#new-signups channel)
 *   → Add to CRM (HubSpot, Salesforce)
 */
export const zapierNewUserSignup = (userData) => {
    sendToZapier(WEBHOOK_URLS.NEW_USER_SIGNUP, {
        event: 'new_user_signup',
        user_name: userData.displayName || 'Unknown',
        user_email: userData.email || '',
        signup_method: userData.provider || 'email',
        photo_url: userData.photoURL || '',
    });
};

/**
 * Trigger: Test drive booked
 * Suggested Zapier actions:
 *   → Send confirmation email to customer
 *   → Create Google Calendar event
 *   → Log to Google Sheets
 *   → Send Slack/WhatsApp alert to sales team
 *   → Send SMS via Twilio
 */
export const zapierTestDriveBooking = (bookingData) => {
    sendToZapier(WEBHOOK_URLS.TEST_DRIVE_BOOKING, {
        event: 'test_drive_booking',
        customer_name: bookingData.name || '',
        customer_email: bookingData.email || '',
        customer_phone: bookingData.phone || '',
        car_model: bookingData.model || '',
        preferred_date: bookingData.preferredDate || '',
        status: 'pending',
    });
};

/**
 * Trigger: Contact form message submitted
 * Suggested Zapier actions:
 *   → Email notification to support team
 *   → Create support ticket (Zendesk, Freshdesk)
 *   → Log to Google Sheets
 *   → Slack alert in #support channel
 */
export const zapierContactMessage = (messageData) => {
    sendToZapier(WEBHOOK_URLS.CONTACT_MESSAGE, {
        event: 'contact_message',
        sender_name: messageData.name || '',
        sender_email: messageData.email || '',
        subject: messageData.subject || 'No Subject',
        message: messageData.message || '',
    });
};
