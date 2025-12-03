// index.js

const express = require('express');
const axios = require('axios'); 
const app = express();
const port = 3000;

// GANTI DENGAN URL WEBHOOK n8n ANDA
const N8N_WEBHOOK_URL = 'http://localhost:5678/webhook-test/http://localhost:5678/webhook-test/90a58ca8-da13-4ce9-a85f-c59373e894f3-afbe-4382-9a76-52efd25afcdd'; 

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Web App Node.js Berjalan. Kirim POST request ke /ask dengan body {"question": "pertanyaan"}');
});

app.post('/ask', async (req, res) => {
    const { question } = req.body;
    if (!question) {
        return res.status(400).send({ error: 'Body harus berisi properti "question"' });
    }

    try {
        console.log(`Menerima pertanyaan: ${question}`);
        
        const n8nResponse = await axios.post(N8N_WEBHOOK_URL, {
            query: question 
        });

        res.status(200).send({
            message: 'Pertanyaan berhasil dikirim dan diproses oleh n8n.',
            n8n_status: n8nResponse.status,
            n8n_data: n8nResponse.data 
        });

    } catch (error) {
        console.error('Error saat memanggil n8n:', error.message);
        res.status(500).send({
            error: 'Gagal menghubungi Webhook n8n atau terjadi kesalahan pemrosesan.',
            details: error.message
        });
    }
});

app.listen(port, () => {
  console.log(`Server Node.js berjalan di http://localhost:${port}`);
});