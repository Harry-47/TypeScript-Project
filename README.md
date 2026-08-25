# 🏦 TypeScript Bank Management System (CLI)

A robust, console-based banking application built with **TypeScript** and **Node.js**, designed to demonstrate **Object-Oriented Programming (OOP)** principles, strict type safety, and clean separation of concerns.

---

## ✨ Features

### 👤 Customer Operations
- **Account Creation & Login:** Secure 4-digit PIN setup and password authentication.
- **Balance Inquiries:** Safe read-only access via encapsulated getters.
- **Fund Transfers & Deposits:** Atomic balance adjustments with dynamic transaction validation.
- **Transaction History:** Real-time logging of sent and received transfers.

### 🛡️ Admin Controls
- **Sanitized Account Auditing:** View all registered accounts with credentials hidden using TypeScript utility types (`Omit`).
- **Account Search:** Multi-parameter search by username or account number.
- **Account Suspension / Deletion:** In-place user removal with protection against self-deletion.
- **Global Transaction Ledger:** Consolidated transaction tracking across all platform accounts via `flatMap`.

---

## 🛠️ Tech Stack & Concepts Covered

- **Language:** TypeScript, Node.js (`readline/promises`)
- **OOP Core:** Inheritance (`Customer` & `Admin` extending `User`), Encapsulation (`private`/`protected` modifiers), Polymorphism (`instanceof` type narrowing).
- **TypeScript Utilities & Features:** Generics, `Omit`, Type Guards, Strict Mode.
- **Architecture:** Layered design separating Models, Services (`BankService`), and CLI Controllers.

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/ts-bank-cli-oop.git](https://github.com/your-username/ts-bank-cli-oop.git)
   cd ts-bank-cli-oop

   Install dependencies:

2. **Install dependencies**
npm install


3. **Run**
npm run dev


🔐 Default Admin Credentials
Username: admin

Password: admin123
