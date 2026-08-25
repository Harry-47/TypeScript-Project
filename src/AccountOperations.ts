import { rl } from "./rl.js";
import { User } from "./User.js";
import { Customer } from "./Customer.js";
import { Admin } from "./Admin.js";
import { BankService } from "./BankService.js";

export async function createAccount(bankService: BankService): Promise<void> {
  console.clear();
  console.log("================================");
  console.log("      CREATE NEW ACCOUNT        ");
  console.log("================================");

  const username = await rl.question("Enter Username: ");
  if (bankService.findByUsername(username)) {
    console.log("Username already exists!");
    await rl.question("\nPress Enter to continue...");
    return;
  }

  const password = await rl.question("Enter Password (min 6 chars): ");
  if (password.length < 6) {
    console.log("Password must be at least 6 characters long!");
    await rl.question("\nPress Enter to continue...");
    return;
  }

  let pinStr = await rl.question("Enter 4-digit PIN: ");
  let confirmPinStr = await rl.question("Confirm 4-digit PIN: ");

  while (
    pinStr.length !== 4 ||
    confirmPinStr.length !== 4 ||
    pinStr !== confirmPinStr ||
    isNaN(Number(pinStr))
  ) {
    console.log("PINs must be exactly 4 digits and match! Try again...");
    pinStr = await rl.question("Enter 4-digit PIN: ");
    confirmPinStr = await rl.question("Confirm 4-digit PIN: ");
  }

  const name = await rl.question("Enter Your Full Name: ");
  const accountNo = bankService.getNextAccountNo();

  const newCustomer = new Customer(
    accountNo,
    name,
    username,
    password,
    Number(pinStr),
    0
  );

  bankService.addCustomer(newCustomer);
  console.log(`\nAccount created successfully! Your Account No is: ${accountNo}`);
  await rl.question("\nPress Enter to continue...");
}

export async function showLoginMenu(
  currentUser: User,
  bankService: BankService
): Promise<void> {
  if (currentUser instanceof Admin) {
    await showAdminMenu(currentUser, bankService);
  } else if (currentUser instanceof Customer) {
    await showUserMenu(currentUser, bankService);
  }
}

export async function showUserMenu(
  customer: Customer,
  bankService: BankService
): Promise<void> {
  let isRunning = true;

  while (isRunning) {
    console.clear();
    console.log("================================");
    console.log(`       Welcome, ${customer.name}`);
    console.log("================================");
    console.log("1.) Check Balance");
    console.log("2.) Deposit Money");
    console.log("3.) Withdraw Money");
    console.log("4.) Transfer Money");
    console.log("5.) View Transactions");
    console.log("6.) Logout");

    const choice = await rl.question("\nChoose an option: ");

    switch (choice.trim()) {
      case "1":
        console.clear();
        console.log("================================");
        console.log(`  YOUR ACCOUNT BALANCE: PKR ${customer.balance}`);
        console.log("================================");
        await rl.question("\nPress Enter to continue...");
        break;

      case "2": {
        console.clear();
        const amount = Number(await rl.question("Enter Deposit Amount (PKR): "));
        if (customer.deposit(amount)) {
          console.log("\nAmount Deposited Successfully!");
        } else {
          console.log("\nInvalid deposit amount!");
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "3": {
        console.clear();
        const amount = Number(await rl.question("Enter Withdraw Amount (PKR): "));
        if (customer.withdraw(amount)) {
          console.log("\nMoney Withdrawn Successfully!");
        } else {
          console.log("\nInvalid amount or Insufficient Balance!");
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "4": {
        console.clear();
        const targetAccNo = await rl.question("Enter Receiver Account No: ");
        const receiver = bankService.findByAccountNo(targetAccNo);

        if (!receiver || !(receiver instanceof Customer)) {
          console.log("\nReceiver Account not found!");
          await rl.question("\nPress Enter to continue...");
          break;
        }

        if (receiver.accountNo === customer.accountNo) {
          console.log("\nCannot transfer to your own account!");
          await rl.question("\nPress Enter to continue...");
          break;
        }

        const amount = Number(await rl.question("Enter Transfer Amount (PKR): "));
        console.log("\nProcessing transaction...");
        await new Promise((res) => setTimeout(res, 1200));

        if (customer.transfer(receiver, amount)) {
          console.log("Transaction Successful!");
        } else {
          console.log("Transaction Failed! Check your balance.");
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "5":
        console.clear();
        console.log("=================================");
        console.log("       YOUR TRANSACTIONS         ");
        console.log("=================================\n");
        if (customer.transactions.length === 0) {
          console.log("No transactions recorded yet.");
        } else {
          console.table(customer.transactions);
        }
        await rl.question("\nPress Enter to continue...");
        break;

      case "6":
        customer.status = "inactive";
        console.log("\nThank you for choosing TS Bank!");
        await rl.question("\nPress Enter to return...");
        isRunning = false;
        break;

      default:
        console.log("Invalid option!");
        await rl.question("\nPress Enter to continue...");
        break;
    }
  }
}

export async function showAdminMenu(
  admin: Admin,
  bankService: BankService
): Promise<void> {
  let isRunning = true;

  while (isRunning) {
    console.clear();
    console.log("================================");
    console.log(`       Welcome, ${admin.name} (Admin)`);
    console.log("================================");
    console.log("1.) View All Accounts");
    console.log("2.) Search Any Account");
    console.log("3.) Delete (Suspend) Account");
    console.log("4.) View All Bank Transactions");
    console.log("5.) Logout");

    const choice = await rl.question("\nChoose an option: ");

    switch (choice.trim()) {
      case "1": {
        console.clear();
        console.log("================ ALL ACCOUNTS ================\n");
        const safeData = admin.viewAllAccounts(bankService.getAllUsers());
        if (safeData.length === 0) {
          console.log("No customers on platform yet.");
        } else {
          console.table(safeData);
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "2": {
        console.clear();
        const opt = await rl.question("Search by: 1) Username  2) Account No: ");
        let found: User | undefined;

        if (opt.trim() === "1") {
          const uName = await rl.question("Enter Username: ");
          found = bankService.findByUsername(uName);
        } else if (opt.trim() === "2") {
          const accNo = await rl.question("Enter Account No: ");
          found = bankService.findByAccountNo(accNo);
        }

        if (found) {
          const safeUser = admin.viewAllAccounts([found]);
          console.table(safeUser);
        } else {
          console.log("\nAccount not found!");
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "3": {
        console.clear();
        const accNo = await rl.question("Enter Account No to Delete: ");
        const deleted = admin.deleteAccount(bankService.getAllUsers(), accNo);
        if (deleted) {
          console.log("\nAccount deleted successfully!");
        } else {
          console.log("\nCannot delete admin or account does not exist.");
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "4": {
        console.clear();
        console.log("================ ALL TRANSACTIONS ================\n");
        const allTx = admin.getAllTransactions(bankService.getAllUsers());
        if (allTx.length === 0) {
          console.log("No transactions recorded yet.");
        } else {
          console.table(allTx);
        }
        await rl.question("\nPress Enter to continue...");
        break;
      }

      case "5":
        admin.status = "inactive";
        console.log("\nAdmin logged out successfully.");
        await rl.question("\nPress Enter to return...");
        isRunning = false;
        break;

      default:
        console.log("Invalid option!");
        await rl.question("\nPress Enter to continue...");
        break;
    }
  }
}