export class LoginPage {
  async gotoLoginPage(): Promise<void> {
    console.log("Navigating to Login Page...");
    // Giả lập delay
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  async login(username: string, password: string): Promise<void> {
    console.log(`Logging in with username: ${username}`);
    // Giả lập delay
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
}
