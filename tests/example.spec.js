const { test, expect } = require('@playwright/test');

test.describe('SauceDemo E-commerce Tests', () => {
  // Fixture สำหรับข้อมูลผู้ใช้
  const users = {
    lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
    testt: { username: 'testt_user', password: 'test_sauce' }
  };

  // Hook ก่อนการทดสอบแต่ละเคส
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  // Hook หลังการทดสอบแต่ละเคส (cleanup)
  test.afterEach(async ({ page }) => {
    await page.close();
  });

  // กลุ่มการทดสอบสำหรับการล็อกอิน
  test.describe('Login Functionality', () => {

    test('should login for all users in one go', async ({ page }) => {
      for (const key of Object.keys(users)) {
        const u = users[key];

        // เปิดหน้า login
        await page.goto('https://www.saucedemo.com/');

        // กรอก username/password
        await page.locator('#user-name').fill(u.username);
        await page.locator('#password').fill(u.password);
        await page.locator('#login-button').click();

        if (key === 'lockedOut') {
          // ตรวจสอบกรณี lockedOut user login ไม่ได้
          await expect(page.locator('[data-test="error"]')).toContainText('locked out');
        } else {
          // ตรวจสอบ user อื่น login สำเร็จ
          await expect(page).toHaveURL(/inventory.html/, { timeout: 15000 });
          await expect(page.locator('.inventory_list')).toBeVisible({ timeout: 15000 });

          // logout ก่อน user ต่อไป
          await page.click('#react-burger-menu-btn');
          await page.click('#logout_sidebar_link');
          await page.waitForURL('https://www.saucedemo.com/');
        }
      }
    });

  });

});
