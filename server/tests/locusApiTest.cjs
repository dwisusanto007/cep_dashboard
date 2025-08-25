const axios = require('axios');
require('dotenv').config({ path: __dirname + '/../.env' });

async function testLocusApi() {
  const username = process.env.ORDER_API_USERNAME;
  const password = process.env.ORDER_API_PASSWORD;
  const basicAuth = 'Basic ' + Buffer.from(`${username}:${password}`).toString('base64');
  const url = 'https://lily-pre-prod.locus-api.com/oms/v1/client/deliver-ai-devo/order/Test-order002';
  const data = {
    "id": "Test-order001",
    "sourceOrderId": "037808",
    "type": "DROP",
    "skills": [],
    "lineItems": [
      {
        "id": "SIZE-S",
        "lineItemId": "SIZE-S",
        "skuId": null,
        "packId": null,
        "name": "SIZE-S",
        "description": null,
        "handlingUnit": "QUANTITY",
        "quantity": 1,
        "quantityUnit": "PC",
        "price": {
          "amount": 25000,
          "currency": null,
          "symbol": null
        },
        "commodityCode": null,
        "parts": [
          {
            "id": null,
            "volume": {
              "value": "0.006",
              "unit": "CM"
            },
            "weight": null,
            "originalWeight": null,
            "dimensions": null,
            "piecesCount": 1
          }
        ],
        "customProperties": {},
        "summary": null,
        "totalVolume": {
          "value": "0.006",
          "unit": "CM"
        },
        "totalWeight": null,
        "handlingUnits": []
      }
    ],
    "slot": {
      "start": "2025-08-07T01:00:00.000+0000",
      "end": "2025-08-07T15:00:00.000+0000"
    },
    "contactPoint": {
      "name": "Customer-001",
      "number": "+628121227",
      "alternateNumber": null,
      "email": null,
      "language": "en-US"
    },
    "volume": {
      "value": "1",
      "unit": "CM"
    },
    "amountTransaction": {
      "amount": {
        "amount": 25000,
        "currency": null,
        "symbol": null
      },
      "exchangeType": "COLLECT"
    },
    "locationAddress": {
      "type": null,
      "customProperties": {},
      "id": null,
      "placeName": "Customer-001",
      "localityName": null,
      "formattedAddress": "Toko ASHENA Jl. Kampung Bantargebang RT 03 RW 005 No. 127 (Belakang Masjid Al-Ikhlas), , Bantar Gebang, Kota Bekasi, Jawa Barat 17151",
      "subLocalityName": null,
      "pincode": null,
      "city": "Bekasi",
      "state": null,
      "countryCode": "ID",
      "locationType": null,
      "placeHash": null,
      "locationSource": null,
      "locationName": null
    },
    "homebaseId": "WH-Cikarang",
    "teamId": "Cikarang",
    "date": "2025-08-10",
    "orderDate": "2025-08-09",
    "orderedOn": "2025-08-09",
    "customerPromisedDate": "2025-08-10"
  };

  console.log('Username:', username);
  console.log('Password:', password);
  console.log('Basic Auth header:', basicAuth);

  try {
    const response = await axios.put(url, data, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': basicAuth
      }
    });
    console.log('Locus API response:', response.data);
  } catch (error) {
    if (error.response) {
      console.log('Locus API error:', error.response.data);
    } else {
      console.error('Request error:', error.message);
    }
  }
}

testLocusApi();
