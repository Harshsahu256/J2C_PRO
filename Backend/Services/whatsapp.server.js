import axios from 'axios';
import MessageLog from '../Models/messageLog.model.js';

// Helper: Message attempt ko database me log karne ke liye
export const logMessage = async (guestId, phone, templateName, status, response) => {
    try {
        await MessageLog.create({
            guestId,
            phone,
            templateName,
            status,
            response,
        });
    } catch (err) {
        console.error('Error logging WhatsApp message:', err.message);
    }
};

// Main WhatsApp Sender
export const sendMessage = async (to, templateName, components = {}, guestId = null) => {
    const API_ENDPOINT = process.env.WACHATSENDER_API_ENDPOINT;
    const API_TOKEN = process.env.WACHATSENDER_API_TOKEN;

    if (!API_ENDPOINT || !API_TOKEN) {
        console.warn('⚠️ WhatsApp API credentials missing in .env');
        return { success: false, message: 'WhatsApp API credentials missing' };
    }

    // Phone number format fix (Country code 91 add karna)
    const cleanPhone = String(to).replace(/\D/g, '');
    const formattedPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

    const data = {
        token: API_TOKEN,
        phone_number: formattedPhone,
        template_name: templateName,
        template_language: "en",
        ...components,
    };

    console.log(`Sending message to ${formattedPhone} via WaChatSender. Template: ${templateName}`);

    try {
        const response = await axios.post(API_ENDPOINT, data, {
            headers: { 'Content-Type': 'application/json' }
        });

        console.log('WaChatSender Response:', JSON.stringify(response.data, null, 2));

        const isSuccess = response.data && (
            response.data.result === 'success' || 
            response.data.status === 'success' || 
            response.data.status === true
        );

        if (isSuccess) {
            await logMessage(guestId, formattedPhone, templateName, 'success', JSON.stringify(response.data));
            return { success: true, data: response.data };
        } else {
            await logMessage(guestId, formattedPhone, templateName, 'failure', JSON.stringify(response.data));
            return { success: false, data: response.data };
        }
    } catch (error) {
        console.error('WaChatSender Error:', error?.response?.data || error.message);
        await logMessage(guestId, formattedPhone, templateName, 'failure', JSON.stringify(error?.response?.data || error.message));
        return { success: false, error: error.message };
    }
};