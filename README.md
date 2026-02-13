# SDET Login Automation Assessment

## Overview

This project automates the login functionality tests for https://the-internet.herokuapp.com/login using Playwright.

## Project Structure

- `pages/` - Page Object Models (e.g., LoginPage.js)
- `tests/` - Test cases (e.g., login.spec.js)
- `playwright.config.js` - Playwright configuration
- `README.md` - Project documentation

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run tests:**
   ```bash
   npx playwright test
   ```

## Test Cases Implemented

- Successful login with valid credentials
- Login with invalid username
- Login with invalid password

## Dependencies

- Node.js
- Playwright

## Notes

- Tests are independent and can run in any order.
- Page Object Model is used for maintainability.

## How to Extend

Add new page objects in `pages/` and new test files in `tests/`.

---

