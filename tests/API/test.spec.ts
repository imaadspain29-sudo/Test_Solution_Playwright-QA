import { test, expect } from '@playwright/test';

test('Create user test', async ({ page }) => {

  const payload = [
    {
      id: 999,
      username: "test_" + Date.now(),
      firstName: "QA",
      lastName: "Test"
    }
  ];

  const response = await page.request.post(
    'https://petstore.swagger.io/v2/user/createWithList',
    {
      data: payload,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'api_key': 'special-key'
      }
    }
  );

  console.log("Status:", response.status());
  console.log("Body:", await response.text());

  expect(response.status()).toBe(200);

});