const express = require('express');
const multer = require('multer');
const { parse } = require('csv-parse');
const fs = require('fs');
const uploadOrder = require('../utils/uploadOrder.cjs');
const router = express.Router();

// Multer config for file upload
const upload = multer({ dest: 'uploads/' });

// POST /upload-order
router.post('/', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'CSV file required' });

  // Debug log: print env credentials
  console.log('[DEBUG] ORDER_API_USERNAME:', process.env.ORDER_API_USERNAME);
  console.log('[DEBUG] ORDER_API_PASSWORD:', process.env.ORDER_API_PASSWORD);

  const results = [];
  let successCount = 0;
  let failCount = 0;

  // Read and parse CSV
  fs.createReadStream(req.file.path)
    .pipe(parse({ columns: true, trim: true }))
    .on('data', row => results.push(row))
    .on('end', async () => {
      // Remove uploaded file
      fs.unlinkSync(req.file.path);
      // Loop and upload each order
      for (const row of results) {
        // Map CSV row to orderData (implement mapping as needed)
        const orderId = row.id || row.orderId || row.sourceOrderId;
        const orderData = { ...row };
        const result = await uploadOrder(orderId, orderData, true); // true = debug
        if (result.success) successCount++;
        else failCount++;
      }
      res.json({ success: true, total: results.length, uploaded: successCount, failed: failCount });
    })
    .on('error', err => {
      fs.unlinkSync(req.file.path);
      res.status(500).json({ error: 'Failed to parse CSV', details: err.message });
    });
});

module.exports = router;
