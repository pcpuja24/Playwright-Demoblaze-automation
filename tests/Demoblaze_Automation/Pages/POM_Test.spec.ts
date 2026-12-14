import { expect, test } from "@playwright/test";
import {SignUpClass} from "./Pages/SignUp";
import {LoginClass} from "./Pages/Login";
import {HomePageClass} from "./Pages/HomePage";
import {CartClass} from "./Pages/Cart";
import {PlaceOrder} from "./pages/PlaceOrder"

test.describe("DemoBlaze E-Commerce Tests", ()=> {
     test.beforeEach("Open Site",async({page})=>{
       await page.goto("https://www.demoblaze.com/");
     })
     test.afterEach("close", async({page})=>{
        await page.close();
     })

       // TC01 - Signup Test
     test("Verify successful signup", async({page})=>{
        const signUpObj = new SignUpClass(page);
        // Generate unique username
        const username = 'Puja' + Date.now();
        const m = await signUpObj.signUp(username,'Puja@1234');
        expect(m).toContain("Sign up successful");
     })

         // TC02 - Login Test
     test("Verify successful login", async({page})=>{
        const loginObj = new LoginClass(page);
        await loginObj.login('Puja7','Puja4');
          // Verify successful login
        await expect(page.locator('#nameofuser')).toContainText('Welcome Puja7');
     })

     // TC03 - Add Product to Cart
      test("Verify product added successfully", async({page})=>{
        const homePageObj = new HomePageClass(page);
        const cartObj = new CartClass(page);
         // Select Laptops category first
        await homePageObj.selectCategory('Laptops');
        const msg = await homePageObj.addProductIntoCart("Sony vaio i5");
        expect(msg).toContain("Product added");
        await homePageObj.navigateToCart();
        await cartObj.waitForCartToLoad();
        // Verify product is available in cart
        expect(await cartObj.isProductInCart('Sony vaio i5')).toBeTruthy();
      
     })

      // TC04 - Delete Product from Cart
      test("Verify product deleted successfully",async({page})=>{
        const homePageObj = new HomePageClass(page);
        const msg = await homePageObj.addProductIntoCart("Sony vaio i5");
        expect(msg).toContain("Product added");
        // Navigate to cart
        await homePageObj.navigateToCart();
        const cartObj = new CartClass(page);
        await cartObj.waitForCartToLoad();
        await cartObj.isProductInCart("Sony vaio i5");
        await cartObj.deleteCartItem("Sony vaio i5");
        await expect(page.locator('#tbodyid tr')).toHaveCount(0);
      
     })

     // TC05 - place order
     test('Verify successful product purchase', async ({ page }) => {
      const homePage = new HomePageClass(page);
      const checkoutPage = new PlaceOrder(page);

    // Step 1: Select laptop
    await homePage.selectCategory('Laptops');

    // Step 2: Add product to cart
    const addMessage = await homePage.addProductIntoCart('Sony vaio i5');
      expect(addMessage).toContain('Product added');

    // Step 3: Navigate to cart
    await homePage.navigateToCart();

    // Step 4: Verify cart product
    await expect(page.locator('#tbodyid tr')).toHaveCount(1);

    // Step 5: Click Place Order
    await checkoutPage.ClickPlaceOrder();

    // Step 6: Fill customer details
    await checkoutPage.fillCustomerDetails('Puja','India','Pune','1234567890123456',
        '12','2027');

    // Step 7: Purchase
    await checkoutPage.purchaseOrder();

    // Step 8: Verify confirmation
    await expect(page.locator('.sweet-alert')).toBeVisible();

    await expect(page.locator('.sweet-alert')).toContainText('Thank you for your purchase');

});

})