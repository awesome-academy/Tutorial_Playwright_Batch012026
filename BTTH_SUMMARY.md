# 📋 BTTH Summary - Register & Login Test Cases

## 🎯 Bài Tập Đã Hoàn Thành

Đây là bài thực hành Playwright áp dụng các method cơ bản vào flow đăng ký (Register) → Đăng nhập (Login) hoàn chỉnh.

---

## 📂 File Cấu Trúc

```
Project Root
├── tests/
│   ├── register/
│   │   ├── register-ui.spec.ts              # UI verification tests
│   │   ├── register-flow.spec.ts            # Registration flow tests
│   │   └── register-and-login-e2e.spec.ts   # E2E tests
│   ├── login/
│   │   ├── login-invalid.spec.ts            # (existing)
│   │   ├── login-valid.spec.ts              # (existing)
│   │   └── login-registered-account.spec.ts # New: Login with registered account
│   └── QUICK_REFERENCE.spec.ts              # Pattern reference & examples
│
├── pages/
│   ├── RegisterPage.ts                      # Page Object for Register
│   ├── loginPage.ts                         # Updated Page Object for Login
│   └── (other existing pages)
│
├── REGISTER_LOGIN_TESTS.md                  # Complete documentation
├── package.json
├── tsconfig.json
└── playwright.config.ts
```

---

## 🧪 Test Files Chi Tiết

### 1. **register-ui.spec.ts** ✅
**Mục đích**: Verify giao diện form Register

**Test Cases** (7 tests):
- ✅ Verify register form title hiển thị đúng
- ✅ Verify Username input field hiển thị
- ✅ Verify First Name input field hiển thị
- ✅ Verify Last Name input field hiển thị
- ✅ Verify Password input field hiển thị
- ✅ Verify Confirm Password input field hiển thị
- ✅ Verify tất cả input fields và button hiển thị

**Methods Sử Dụng**:
```javascript
page.goto()
page.locator()
expect().toBeVisible()
expect().toHaveText()
expect().toBeEnabled()
```

---

### 2. **register-flow.spec.ts** ✅
**Mục đích**: Test chức năng đăng ký với các scenario khác nhau

**Test Cases** (3 tests):
- ✅ Register with valid credentials → Successful registration
- ✅ Register with empty username → Shows error
- ✅ Register with mismatched passwords → Shows error

**Methods Sử Dụng**:
```javascript
page.goto()
locator.fill()
locator.click()
page.waitForLoadState()
expect().toBeVisible()
expect().toHaveText()
expect().toBeEnabled()
```

---

### 3. **login-registered-account.spec.ts** ✅
**Mục đích**: Test Login với account đã đăng ký

**Test Cases** (5 tests):
- ✅ Login with valid registered credentials → Successful login
- ✅ Verify login page form elements hiển thị
- ✅ Login with invalid credentials → Shows error
- ✅ Login with empty username → Shows validation error
- ✅ Login with empty password → Shows validation error

**Methods Sử Dụng**:
```javascript
page.goto()
locator.fill()
locator.click()
expect().toBeVisible()
expect().toBeEnabled()
expect().toHaveText()
```

---

### 4. **register-and-login-e2e.spec.ts** ✅
**Mục đích**: End-to-End test - Register → Login Complete Flow

**Test Cases** (2 tests):
- ✅ Complete flow: Register new user and login with registered credentials
- ✅ Register with unique data each time

**Methods Sử Dụng**:
```javascript
RegisterPage & LoginPage (POM)
locator.fill()
locator.click()
expect().toHaveValue()
expect().toBeVisible()
```

---

## 🏗️ Page Object Models (POM)

### RegisterPage.ts
```typescript
class RegisterPage {
  // Locators
  usernameInput
  firstNameInput
  lastNameInput
  passwordInput
  confirmPasswordInput
  registerButton
  formTitle

  // Methods
  goto()
  fillRegistrationForm(...)
  submitForm()
  registerWithCredentials(...)
  isFormTitleVisible()
  areAllInputsVisible()
  isRegisterButtonEnabled()
  getErrorMessage()
}
```

### LoginPage.ts (Updated)
```typescript
class LoginPage {
  // Locators
  usernameInput
  passwordInput
  loginButton
  pageHeading

  // Methods
  gotoLoginPage()
  fillLoginForm(...)
  submitForm()
  login(...)
  isLoginFormVisible()
  isLoginButtonEnabled()
  isOnLoginPage()
  getErrorMessage()
  isLoginSuccessful()
}
```

---

## 📊 Tổng Số Test Cases

| File | Tests | Status |
|------|-------|--------|
| register-ui.spec.ts | 7 | ✅ Complete |
| register-flow.spec.ts | 3 | ✅ Complete |
| login-registered-account.spec.ts | 5 | ✅ Complete |
| register-and-login-e2e.spec.ts | 2 | ✅ Complete |
| **Total** | **17** | ✅ |

---

## 🚀 Cách Chạy Test

### 1. Chạy tất cả test:
```bash
npm test
```

### 2. Chạy với UI Mode (dễ nhất để học):
```bash
npm run test:ui
```

### 3. Chạy test cụ thể:
```bash
# Chạy file register-ui
npx playwright test tests/register/register-ui.spec.ts

# Chạy test cụ thể
npx playwright test -g "Register with valid credentials"

# Chạy với headed mode (nhìn thấy browser)
npm run test:headed
```

### 4. Debug test:
```bash
npx playwright test --debug
```

---

## 📚 Key Concepts Đã Học

### ✅ Basic Methods:
- `page.goto(url)` - Truy cập trang
- `page.locator(selector)` - Tìm element
- `locator.fill(value)` - Nhập text
- `locator.click()` - Click button
- `page.waitForLoadState()` - Đợi page load

### ✅ Assertions:
- `expect(locator).toBeVisible()` - Element hiển thị
- `expect(locator).toHaveText(text)` - Verify text
- `expect(locator).toBeEnabled()` - Button enabled
- `expect(locator).toHaveValue(value)` - Input có value

### ✅ Best Practices:
- **Page Object Model** - Tổ chức code tốt hơn
- **Unique Data Generation** - Tránh conflict
- **Explicit Waits** - Tránh flaky tests
- **Error Handling** - Safe element checks
- **Flexible Selectors** - Robust với HTML changes

---

## 🔍 URL Được Test

| Page | URL |
|------|-----|
| Register | https://buggy.justtestit.org/register |
| Login | https://buggy.justtestit.org/login |

---

## 💡 Kinh Nghiệm Rút Ra

### Do's ✅
- Luôn `waitForLoadState()` sau navigation
- Dùng flexible selectors (multiple options)
- Generate unique data (timestamp, random)
- Handle errors safely (`.catch(() => false)`)
- Dùng Page Object Model để tái sử dụng code
- Verify trước khi interact (isVisible, isEnabled)

### Don'ts ❌
- Đừng dùng hardcoded delays/sleep
- Đừng rely on element position
- Đừng quên await/async
- Đừng assume HTML structure
- Đừng click element mà chưa verify state
- Đừng để test data xung đột

---

## 📖 Documentation Files

| File | Mục đích |
|------|---------|
| `REGISTER_LOGIN_TESTS.md` | Complete documentation với examples |
| `QUICK_REFERENCE.spec.ts` | Patterns & tips cho Playwright |
| `this file` | Summary của bài tập |

---

## 🎓 Bài Học Tiếp Theo

Sau khi hoàn thành bài này, có thể học:
1. ✅ API Testing (verify responses)
2. ✅ Advanced Selectors (CSS, XPath)
3. ✅ Test Data Management (fixtures, factories)
4. ✅ CI/CD Integration (GitHub Actions)
5. ✅ Visual Testing (screenshots, diff)
6. ✅ Performance Testing (metrics)

---

## ✨ Kết Luận

Bài thực hành này đã hoàn thành các yêu cầu:

✅ **Register Form UI Verification** - Kiểm tra giao diện form
✅ **Register Flow Testing** - Test đăng ký với các scenario
✅ **Login Testing** - Test đăng nhập với credential
✅ **End-to-End Flow** - Complete Register → Login flow
✅ **Page Object Model** - Code tổ chức tốt, tái sử dụng
✅ **Best Practices** - Áp dụng industry standards

**Total: 17 test cases hoàn chỉnh và sẵn sàng chạy! 🎉**

---

**By: GitHub Copilot** | Date: 2026-02-24
