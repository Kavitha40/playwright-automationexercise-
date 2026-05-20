import { Given, When, Then } from "@cucumber/cucumber";
import { LoginPage } from "../pages/LoginPage";
import { CustomWorld } from "./world";
import * as userData from "../testdata/user.json";

let loginPage: LoginPage;

Given("I navigate to the home page", async function (this: CustomWorld) {
  loginPage = new LoginPage(this.page);
  await loginPage.navigate(this.config.baseURL);
});

When("I log in with valid credentials", async function (this: CustomWorld) {
  const user = userData.validUser;
  await loginPage.login(user.email, user.password);
});

Then("I should see the dashboard", async function (this: CustomWorld) {
  await loginPage.verifyDashboardVisible();
});
