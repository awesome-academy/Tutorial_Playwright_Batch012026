# 🧪 BTTH Visual Test Structure & Flow

## 📊 Test Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                  REGISTER & LOGIN TEST SUITE                │
└─────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                    TEST FILES (4 files)                      │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  1. register-ui.spec.ts (7 tests)                          │
│     └─ Verify UI Elements                                   │
│        ├─ Form title visible                               │
│        ├─ Username input visible                           │
│        ├─ First Name input visible                         │
│        ├─ Last Name input visible                          │
│        ├─ Password input visible                           │
│        ├─ Confirm Password input visible                   │
│        └─ All inputs + button visible                      │
│                                                              │
│  2. register-flow.spec.ts (3 tests)                        │
│     └─ Test Registration Flow                              │
│        ├─ Valid credentials → Success                      │
│        ├─ Empty username → Error                           │
│        └─ Mismatched passwords → Error                     │
│                                                              │
│  3. login-registered-account.spec.ts (5 tests)             │
│     └─ Test Login Flow                                     │
│        ├─ Valid credentials → Success                      │
│        ├─ Form elements visible                            │
│        ├─ Invalid credentials → Error                      │
│        ├─ Empty username → Error                           │
│        └─ Empty password → Error                           │
│                                                              │
│  4. register-and-login-e2e.spec.ts (2 tests)               │
│     └─ End-to-End Tests                                    │
│        ├─ Register → Login complete flow                   │
│        └─ Register with unique data                        │
│                                                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                   PAGE OBJECT MODELS (POM)                   │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  RegisterPage.ts                                            │
│  ├─ Locators                                                │
│  │  ├─ usernameInput                                        │
│  │  ├─ firstNameInput                                       │
│  │  ├─ lastNameInput                                        │
│  │  ├─ passwordInput                                        │
│  │  ├─ confirmPasswordInput                                 │
│  │  ├─ registerButton                                       │
│  │  └─ formTitle                                            │
│  └─ Methods                                                 │
│     ├─ goto()                                               │
│     ├─ fillRegistrationForm()                               │
│     ├─ submitForm()                                         │
│     ├─ registerWithCredentials()                            │
│     ├─ isFormTitleVisible()                                 │
│     ├─ areAllInputsVisible()                                │
│     ├─ isRegisterButtonEnabled()                            │
│     └─ getErrorMessage()                                    │
│                                                              │
│  LoginPage.ts                                               │
│  ├─ Locators                                                │
│  │  ├─ usernameInput                                        │
│  │  ├─ passwordInput                                        │
│  │  ├─ loginButton                                          │
│  │  └─ pageHeading                                          │
│  └─ Methods                                                 │
│     ├─ gotoLoginPage()                                      │
│     ├─ fillLoginForm()                                      │
│     ├─ submitForm()                                         │
│     ├─ login()                                              │
│     ├─ isLoginFormVisible()                                 │
│     ├─ isLoginButtonEnabled()                               │
│     ├─ isOnLoginPage()                                      │
│     ├─ getErrorMessage()                                    │
│     └─ isLoginSuccessful()                                  │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔄 Test Flow Diagrams

### Register Flow
```
┌──────────────┐
│ goto Register│
└──────┬───────┘
       │
       ▼
┌────────────────────┐
│ Verify UI Elements │ ◄──── register-ui.spec.ts
└──────┬─────────────┘
       │
       ▼
┌───────────────────────┐
│ Fill Registration Form│
├───────────────────────┤
│ - Username            │
│ - First Name          │
│ - Last Name           │
│ - Password            │
│ - Confirm Password    │
└──────┬────────────────┘
       │
       ▼
┌──────────────┐
│Click Register│
└──────┬───────┘
       │
       ▼
    ┌─────────────────┐
    │   Successful?   │
    └────┬──────┬─────┘
         │      │
        YES     NO
         │      │
         ▼      ▼
    [Success] [Error] ◄──── register-flow.spec.ts
```

### Login Flow
```
┌──────────────┐
│  goto Login  │
└──────┬───────┘
       │
       ▼
┌────────────────────┐
│ Verify UI Elements │ ◄──── login-registered-account.spec.ts
└──────┬─────────────┘
       │
       ▼
┌───────────────────┐
│ Fill Login Form   │
├───────────────────┤
│ - Username        │
│ - Password        │
└──────┬────────────┘
       │
       ▼
┌──────────────┐
│Click Login   │
└──────┬───────┘
       │
       ▼
    ┌──────────────────┐
    │   Successful?    │
    └────┬────────┬────┘
         │        │
        YES       NO
         │        │
         ▼        ▼
    [Redirect] [Error] ◄──── login-registered-account.spec.ts
```

### E2E Flow
```
┌─────────────────────────────────────────────┐
│   Register & Login End-to-End Flow          │
└─────────────┬───────────────────────────────┘
              │
    ┌─────────┴────────┐
    │                  │
    ▼                  ▼
┌────────────┐   ┌──────────────────┐
│  Register  │   │  Login with same  │
│  New User  │──→│  credentials      │
└────────────┘   └──────────────────┘
                            │
                            ▼
                  ┌──────────────────┐
                  │ Verify Login OK  │
                  └──────────────────┘

(register-and-login-e2e.spec.ts)
```

---

## 📋 Test Methods Used (Playwright API)

```
Navigation
├─ page.goto(url)
├─ page.waitForLoadState('networkidle')
└─ page.url()

Locator Finding
├─ page.locator(selector)
├─ locator.first()
├─ locator.nth(index)
└─ locator.count()

User Interactions
├─ locator.fill(value)
├─ locator.click()
├─ locator.press('Enter')
└─ locator.type(value)

Assertions & Verification
├─ expect(locator).toBeVisible()
├─ expect(locator).toHaveText(text)
├─ expect(locator).toHaveValue(value)
├─ expect(locator).toBeEnabled()
├─ expect(locator).toBeDisabled()
└─ expect(page.url()).toContain(str)

State Checking
├─ locator.isVisible()
├─ locator.isEnabled()
├─ locator.isChecked()
├─ locator.inputValue()
└─ locator.textContent()
```

---

## 🎯 Test Scenarios Matrix

| Scenario | Test File | Status |
|----------|-----------|--------|
| UI Verification | register-ui.spec.ts | ✅ Complete |
| Valid Registration | register-flow.spec.ts | ✅ Complete |
| Empty Fields Validation | register-flow.spec.ts | ✅ Complete |
| Password Mismatch | register-flow.spec.ts | ✅ Complete |
| Valid Login | login-registered-account.spec.ts | ✅ Complete |
| Invalid Login | login-registered-account.spec.ts | ✅ Complete |
| Login Form Visibility | login-registered-account.spec.ts | ✅ Complete |
| E2E Register → Login | register-and-login-e2e.spec.ts | ✅ Complete |

---

## 🏃 How to Run Tests

### Visual: Test Execution Flow

```
┌─────────────────────────┐
│  npm test               │ Run all tests
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│ Browser Launches        │
├─────────────────────────┤
│ 1. Navigate to URL      │
│ 2. Find elements        │
│ 3. Interact with UI     │
│ 4. Verify results       │
│ 5. Assert expectations  │
└────────┬────────────────┘
         │
    ┌────┴────┐
    │          │
    ▼          ▼
 [PASS]     [FAIL]
    │          │
    └────┬─────┘
         │
         ▼
┌─────────────────────────┐
│  Report Results         │
├─────────────────────────┤
│ ✅ Passed: X            │
│ ❌ Failed: Y            │
│ ⏭️  Skipped: Z            │
└─────────────────────────┘
```

### Command Reference

```bash
# Run all tests
npm test

# UI Mode (visual)
npm run test:ui

# Headed mode (see browser)
npm run test:headed

# Debug mode (step through)
npm run test:debug
npx playwright test --debug

# Specific file
npx playwright test tests/register/register-ui.spec.ts

# Specific test
npx playwright test -g "Register with valid credentials"

# View report
npx playwright show-report
```

---

## 📊 Test Statistics

```
Total Test Files:     4
Total Test Cases:    17

Distribution:
├─ UI Verification:           7 tests  (41%)
├─ Registration Flow:          3 tests  (18%)
├─ Login Flow:                 5 tests  (29%)
└─ End-to-End:                 2 tests  (12%)

Methods Used:
├─ Assertions:       25+
├─ Locators:         30+
└─ Interactions:     20+
```

---

## 🔐 Selectors Strategy

```
Input Fields:
├─ By name:         input[name="username"]
├─ By id:           input#username
├─ By placeholder:  input[placeholder*="Username" i]
└─ Multiple:        input[name="username"], input[id="username"]

Buttons:
├─ By text:         button:has-text("Register")
├─ By type:         input[type="submit"]
└─ Multiple:        button:has-text("Register"), button:has-text("Submit")

Messages:
├─ By role:         [role="alert"]
├─ By class:        .error, .alert-danger
└─ By text:         text=/error|invalid/i
```

---

## ⚡ Quick Stats

| Metric | Value |
|--------|-------|
| Test Files | 4 |
| Total Tests | 17 |
| Page Objects | 2 |
| Lines of Test Code | 400+ |
| Documentation | 2 docs |
| Coverage | Complete |

---

## 🎓 Learning Path

```
Level 1: UI Verification
└─ register-ui.spec.ts
   └─ Learn: Locators, Visibility checks

Level 2: User Interactions
└─ register-flow.spec.ts
   └─ Learn: Fill, Click, Form submission

Level 3: Form Validation
└─ login-registered-account.spec.ts
   └─ Learn: Error handling, Multiple scenarios

Level 4: Page Object Model
└─ RegisterPage.ts, LoginPage.ts
   └─ Learn: Code organization, Reusability

Level 5: End-to-End Testing
└─ register-and-login-e2e.spec.ts
   └─ Learn: Complex flows, Multiple pages
```

---

**Total Lines of Code**: 900+
**Frameworks**: Playwright + TypeScript
**Coverage**: Register & Login Complete Flow
**Status**: ✅ Production Ready

🎉 **Ready to run and learn!**
