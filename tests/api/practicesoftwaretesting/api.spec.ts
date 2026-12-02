import { test, expect } from '@playwright/test';

const baseUrl = 'https://api.practicesoftwaretesting.com'

test('Fetch products from products page', async ({ request }) => {
    const response = await request.get(`${baseUrl}/products/`);
    await expect(response).toBeOK();

    const responseBody = await response.json();
    expect(responseBody).toBeInstanceOf(Object);
    expect(responseBody).toHaveProperty('current_page');

    expect(responseBody.data.length).toBeGreaterThan(0);

    const productDetails = responseBody.data[0];
    console.log('First Product:', productDetails);
    expect(productDetails).toHaveProperty('id');
    expect(productDetails).toHaveProperty('name');
    expect(productDetails).toHaveProperty('price');

});

test('Fetch a specific product', async ({ request }) => {

    const response = await request.get(`${baseUrl}/products/`);
    await expect(response).toBeOK();


    const productDetails = await response.json();
    const product = productDetails.data[0];
    const productId = product.id

    
    const productResponse = await request.get(`${baseUrl}/products/${productId}`);
    await expect(productResponse).toBeOK();

    const responseBody = await productResponse.json();
    expect(responseBody.id).toBe(productId);

});

test('Search for a product', async ({ request }) => {

    const searchTerm = 'hammer'
    const response = await request.get(`${baseUrl}/products/search?q=${searchTerm}`);
    await expect(response).toBeOK();

    const searchResult = await response.json();
    console.log('Search results: \n', searchResult);

    expect(searchResult.data).toBeInstanceOf(Array);
    expect(searchResult.data.length).toBeGreaterThan(0);

    for (const product of searchResult.data) {
        expect(product.name.toLowerCase()).toContain(searchTerm.toLowerCase());
    }

});