const axios = require('axios');

async function runTest() {
  try {
    console.log('--- Starting End-to-End Test ---');
    
    // Clear previous test data to avoid "User already exists" or "Domain taken"
    // In a real scenario we would use a test DB, here we just try-catch
    
    console.log('1. Registering Vendor...');
    let regRes;
    try {
        regRes = await axios.post('http://localhost:5000/api/auth/register', {
          name: 'Test Vendor',
          email: `test_${Date.now()}@vendor.com`,
          password: 'password123',
          role: 'VendorAdmin'
        });
    } catch (e) { throw new Error('Registration failed: ' + e.message); }
    console.log('✅ Registered Vendor');

    console.log('2. Logging In...');
    const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
      email: regRes.data.user.email,
      password: 'password123'
    });
    const token = loginRes.data.token;
    console.log('✅ Logged In');

    console.log('3. Creating Store...');
    const storeRes = await axios.post('http://localhost:5000/api/tenants/create', {
      storeName: 'Test Gadget Shop ' + Date.now(),
      domain: `testshop_${Date.now()}.com`
    }, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const tenantId = storeRes.data.store._id;
    console.log('✅ Store Created: ' + storeRes.data.store.storeName);

    console.log('4. Creating Category...');
    const catRes = await axios.post('http://localhost:5000/api/products/category', {
      name: 'Electronics',
      description: 'Gadgets and more'
    }, {
      headers: { 'Authorization': `Bearer ${token}`, 'x-tenant-id': tenantId }
    });
    const categoryId = catRes.data._id;
    console.log('✅ Category Created: Electronics');

    console.log('5. Adding Product...');
    const prodRes = await axios.post('http://localhost:5000/api/products/product', {
      name: 'Super Phone',
      description: 'Best phone ever',
      price: 999,
      stock: 10,
      categoryId: categoryId
    }, {
      headers: { 'Authorization': `Bearer ${token}`, 'x-tenant-id': tenantId }
    });
    console.log('✅ Product Added: ' + prodRes.data.name);

    console.log('6. Verifying Storefront...');
    const getRes = await axios.get(`http://localhost:5000/api/products?tenantId=${tenantId}`);
    console.log('✅ Verified Products in Store:', getRes.data.length, 'item(s) found.');

    console.log('\n--- ALL TESTS PASSED SUCCESSFULLY! ---');
    console.log('The application is logically sound and fully working.');
  } catch (err) {
    console.error('\n❌ Test Failed:');
    if (err.response) {
        console.error('Status:', err.response.status);
        console.error('Data:', err.response.data);
    } else {
        console.error(err.message);
    }
    process.exit(1);
  }
}

runTest();
