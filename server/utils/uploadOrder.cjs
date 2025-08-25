const axios = require('axios');

/**
 * Upload a single order to Locus API
 * @param {string} orderId - The order ID (for URL)
 * @param {object} orderData - The order payload (JSON)
 * @returns {Promise<object>} - API response
 */
async function uploadOrder(orderId, orderData, debug = false) {
  // Ambil username & password dari env
  const username = process.env.ORDER_API_USERNAME;
  const password = process.env.ORDER_API_PASSWORD;
  const basicAuth = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');

  const url = `https://lily-pre-prod.locus-api.com/oms/v1/client/deliver-ai-devo/order/${orderId}`;

  // Debug log: print Authorization header
  if (debug) {
    console.log('[DEBUG] Authorization header:', basicAuth);
    console.log('[DEBUG] Locus API URL:', url);
  }

  try {
    const response = await axios.put(url, orderData, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': basicAuth
      },
      timeout: 15000
    });
    console.log(`[UPLOAD ORDER] Success: ${orderId}`);
    return { success: true, data: response.data };
  } catch (error) {
    console.error(`[UPLOAD ORDER] Failed: ${orderId}`, error.response?.data || error.message);
    return { success: false, error: error.response?.data || error.message };
  }
}

module.exports = uploadOrder;
