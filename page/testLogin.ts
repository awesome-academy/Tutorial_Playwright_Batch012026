import { LoginPage } from "./loginPage";
import { DashboardPage } from "./dashboardPage";

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

async function testLogin(): Promise<void> {
  await loginPage.gotoLoginPage();
  await loginPage.login("admin", "123456");
  await dashboardPage.verifyLoginSuccess();
}

// Gọi hàm test
testLogin();
