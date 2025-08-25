const axios = require('axios');

/**
 * Upload a single order to Locus API
 * @param {string} orderId - The order ID (for URL)
 * @param {object} orderData - The order payload (JSON)
 * @param {string} token - Bearer token for Authorization
 * @returns {Promise<object>} - API response
 */
async function uploadOrder(orderId, orderData, token) {
  const url = `https://lily-pre-prod.locus-api.com/oms/v1/client/deliver-ai-devo/order/${orderId}`;
  try {
    const response = await axios.put(url, orderData, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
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
