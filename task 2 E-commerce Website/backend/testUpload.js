const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');

async function test() {
  try {
    // 1. Register a user (farmer)
    let email = 'farmer' + Date.now() + '@test.com';
    const regRes = await axios.post('http://localhost:5000/api/auth/register', {
      name: 'Test Farmer',
      email: email,
      password: 'password123',
      role: 'farmer'
    });
    const token = regRes.data.token;
    console.log("Token:", token);

    // 2. Create the file to upload
    fs.writeFileSync('test.jpg', 'fake image data');

    // 3. Add product using the same incorrect axios config from frontend
    const form = new FormData();
    form.append('name', 'onion');
    form.append('price', '2');
    form.append('quantity', '50');
    form.append('category', 'Vegetables');
    form.append('image', fs.createReadStream('test.jpg'));

    try {
      const prodRes = await axios.post('http://localhost:5000/api/products', form, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${token}`
        }
      });
      console.log('Success:', prodRes.data);
    } catch (e) {
      console.log('Error adding product:', e.response ? e.response.status : 'no response');
      console.log('Error data:', e.response ? e.response.data : e.message);
    }
  } catch (err) {
    console.error('Initial setup error:', err.message);
  }
}
test();
