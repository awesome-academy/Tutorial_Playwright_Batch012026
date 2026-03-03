# BTTH – Đăng ký & Đăng nhập | Register & Login Test Cases

## 📍 Mục tiêu (Objectives)

Bài thực hành này hướng dẫn cách viết Playwright test cases cho flow đăng ký (Register) → Đăng nhập (Login) trên website demo.

**Kỹ năng được áp dụng:**
- `page.goto()` - Truy cập trang
- `locator()` - Tìm element
- `fill()` - Nhập dữ liệu vào input
- `click()` - Click button
- `expect().toBeVisible()` - Verify element hiển thị
- `expect().toHaveText()` - Verify text content
- `expect().toBeEnabled()` - Verify button enabled

---

## 🌐 Trang test (Website Under Test)

**URL**: https://buggy.justtestit.org/register

---

## 📁 Cấu trúc Test Files

### 1. **tests/register/register-ui.spec.ts**
   - **Mục đích**: Verify UI elements của form Register
   - **Test cases**:
     - Verify form title "Register with Buggy Cars Rating" hiển thị đúng
     - Verify các input fields hiển thị: Username, First Name, Last Name, Password, Confirm Password
     - Verify Register button hiển thị và enabled

### 2. **tests/register/register-flow.spec.ts**
   - **Mục đích**: Test chức năng Register với các scenario
   - **Test cases**:
     - Register with valid credentials (successful registration)
     - Register with empty username field (validation error)
     - Register with mismatched password and confirm password

### 3. **tests/login/login-registered-account.spec.ts**
   - **Mục đích**: Test Login với account đã đăng ký
   - **Test cases**:
     - Login with valid registered credentials
     - Verify login page form elements
     - Login with invalid credentials shows error
     - Login with empty username field
     - Login with empty password field

### 4. **tests/register/register-and-login-e2e.spec.ts**
   - **Mục đích**: End-to-End test - Register → Login flow
   - **Test cases**:
     - Complete flow: Register new user and login with registered credentials
     - Register with unique data each time

---

## 📄 Page Object Models (POM)

### **pages/RegisterPage.ts**
Encapsulates all Register page interactions:
- `goto()` - Navigate to register page
- `fillRegistrationForm()` - Fill all form fields
- `submitForm()` - Submit the form
- `registerWithCredentials()` - Complete registration in one call
- `isFormTitleVisible()` - Check form title
- `areAllInputsVisible()` - Check all inputs visible
- `isRegisterButtonEnabled()` - Check button enabled
- `getErrorMessage()` - Get error message if present

### **pages/LoginPage.ts**
Encapsulates all Login page interactions:
- `gotoLoginPage()` - Navigate to login page
- `fillLoginForm()` - Fill username and password
- `submitForm()` - Submit the form
- `login()` - Complete login in one call
- `isLoginFormVisible()` - Check form visible
- `isLoginButtonEnabled()` - Check button enabled
- `isOnLoginPage()` - Check if on login page
- `getErrorMessage()` - Get error message if present
- `isLoginSuccessful()` - Check login success

---

## 🚀 Cách chạy các test

### Chạy tất cả test cases:
```bash
npm test
```

### Chạy với UI Mode (dễ dàng quan sát):
```bash
npm run test:ui
```

### Chạy với headed mode (thấy browser):
```bash
npm run test:headed
```

### Chạy test file cụ thể:
```bash
npx playwright test tests/register/register-ui.spec.ts
npx playwright test tests/register/register-flow.spec.ts
npx playwright test tests/login/login-registered-account.spec.ts
npx playwright test tests/register/register-and-login-e2e.spec.ts
```

### Chạy test cụ thể:
```bash
npx playwright test -g "Register with valid credentials"
npx playwright test -g "Login with valid registered credentials"
```

---

## 📊 Test Reports

Sau khi chạy test, xem report:
```bash
npx playwright show-report
```

---

## ✅ Test Scenarios Chi Tiết

### **1. Register UI Verification Tests**

#### Test: Verify register form title is displayed correctly
```typescript
// Navigate to register page
// Verify heading "Register with Buggy Cars Rating" is visible
```

#### Test: Verify all input fields are visible
- Username input
- First Name input
- Last Name input
- Password input
- Confirm Password input
- Register button (visible and enabled)

---

### **2. Register Flow Tests**

#### Test: Register with valid credentials
```
1. Navigate to https://buggy.justtestit.org/register
2. Fill Username: testuser_[timestamp]
3. Fill First Name: Test
4. Fill Last Name: User
5. Fill Password: TestPassword123!
6. Fill Confirm Password: TestPassword123!
7. Click Register button
8. Verify: No error message + Page redirect (URL không chứa 'register')
```

#### Test: Register with empty username
```
1. Navigate to register page
2. Leave Username empty
3. Fill other required fields
4. Click Register
5. Verify: Error message appears hoặc form vẫn ở register page
```

#### Test: Register with mismatched passwords
```
1. Fill form với password không khớp
2. Click Register
3. Verify: Error message về password mismatch
```

---

### **3. Login Tests**

#### Test: Login with valid credentials
```
1. Navigate to https://buggy.justtestit.org/login
2. Fill Username: [registered username]
3. Fill Password: [registered password]
4. Click Login
5. Verify:
   - URL không chứa 'login' hoặc
   - Welcome/Dashboard message hiển thị
```

#### Test: Login with invalid credentials
```
1. Fill form với invalid credentials
2. Click Login
3. Verify: Error message appears hoặc vẫn ở login page
```

#### Test: Login with empty fields
```
1. Click Login với username/password empty
2. Verify: Form validation error appears
```

---

### **4. End-to-End Tests (E2E)**

#### Test: Complete flow - Register → Login
```
1. Register with unique credentials:
   - Username: user_[timestamp]
   - firstName: John
   - lastName: Doe
   - Password: TestPassword123!@#

2. Verify registration successful (URL changed)

3. Navigate to login page

4. Login with registered credentials

5. Verify login successful (redirect or welcome message)
```

---

## 🎯 Best Practices Áp Dụng

### 1. **Page Object Model (POM)**
- Tất cả locators được centralize trong RegisterPage và LoginPage class
- Dễ maintain khi UI thay đổi
- Code reusable trong nhiều test cases

### 2. **Unique Data Generation**
```typescript
const timestamp = Date.now();
const testUsername = `testuser_${timestamp}`;
```
- Tránh conflict với dữ liệu cũ
- Mỗi test run có dữ liệu unique

### 3. **Explicit Waits**
```typescript
await page.waitForLoadState('networkidle');
```
- Đợi page load xong trước khi verify
- Tránh flaky tests

### 4. **Flexible Locators**
```typescript
page.locator('input[name="username"], input[id="username"], input[placeholder*="Username" i]')
```
- Support multiple HTML structures
- Robust khi HTML thay đổi

### 5. **Error Handling**
```typescript
const isErrorVisible = await errorMessage.isVisible().catch(() => false);
```
- Try-catch cho isVisible() calls
- Tránh lỗi khi element không tồn tại

---

## 🔧 Troubleshooting

### Q: Test không tìm thấy element?
**A**: Kiểm tra:
1. Selectors trong RegisterPage/LoginPage có đúng không
2. Element đã load xong hay chưa (dùng waitForLoadState)
3. Inspect element trên website để verify selectors

### Q: Test flaky (đôi khi pass, đôi khi fail)?
**A**: Solutions:
1. Thêm waits: `await page.waitForLoadState('networkidle')`
2. Dùng explicit waits: `await page.locator('...').waitFor()`
3. Tăng timeout trong playwright.config.ts

### Q: Passwords không được fill?
**A**:
```typescript
// Đảm bảo input không hidden
await expect(passwordInput).toBeVisible();
// Dùng force: true nếu cần
await passwordInput.fill(password, { force: true });
```

---

## 📚 Tài liệu Tham Khảo

- [Playwright Documentation](https://playwright.dev)
- [Locator API](https://playwright.dev/docs/api/class-locator)
- [Test Assertions](https://playwright.dev/docs/test-assertions)
- [Page Object Model](https://playwright.dev/docs/pom)

---

## 📝 Ghi chú

- Website demo có thể thay đổi, cập nhật selectors nếu cần
- Sử dụng `--headed` flag để debug: `npm run test:headed`
- Check `test-results/` folder để xem failed test screenshots
