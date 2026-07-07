const express = require('express');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

const app = express();
app.post('/test', upload.single('image'), (req, res) => {
    res.json({ body: req.body });
});

app.use((err, req, res, next) => {
    res.status(500).json({ message: 'Global error', err: err.message });
});

app.listen(5001, async () => {
    const axios = require('axios');
    const FormData = require('form-data');
    const form = new FormData();
    form.append('name', 'test');
    
    try {
        // Here we override headers so boundary is lost, simulating what happens in browser Axios
        const res = await axios.post('http://localhost:5001/test', form.getBuffer(), {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        console.log("Success:", res.data);
    } catch(e) {
        console.log("Error:", e.response ? e.response.data : e.message);
    }
    process.exit();
});
