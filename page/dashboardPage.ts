export class DashboardPage {
  async verifyLoginSuccess(): Promise<void> {
    console.log("Login successful. Dashboard loaded!");
    // Giả lập delay
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}
