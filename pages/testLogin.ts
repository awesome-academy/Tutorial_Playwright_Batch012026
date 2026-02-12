import { DashboardPage } from "./dashboardPage";
import { LoginPage } from "./loginPage";

async function testLogin() {
  const loginPage = new LoginPage();
  const dashboardPage = new DashboardPage();

  await loginPage.gotoLoginPage();
  await loginPage.login("admin", "123456");
  await dashboardPage.verifyLoginSuccess();
}

testLogin();
