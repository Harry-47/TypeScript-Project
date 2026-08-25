import { rl } from "./rl.js";
import { User } from "./User.js";
import { BankService } from "./BankService.js";
import { createAccount, showLoginMenu } from "./AccountOperations.js";

const bankService = new BankService();
let currentUser: User | undefined = undefined;

(async function main(): Promise<void> {
  let isRunning = true;

  while (isRunning) {
    console.clear();
    console.log("================================");
    console.log("       WELCOME TO TS BANK       ");
    console.log("================================");
    console.log("1. Register");
    console.log("2. Login");
    console.log("3. Exit\n");

    const choice = await rl.question("Choose an option: ");

    switch (choice.trim()) {
      case "1":
        await createAccount(bankService);
        break;

      case "2": {
        const username = await rl.question("Enter Username: ");
        const password = await rl.question("Enter Password: ");

        const matchedUser = bankService.findByUsername(username);

        if (!matchedUser || !matchedUser.verifyPassword(password)) {
          console.log("\nInvalid username or password!");
          await rl.question("\nPress Enter to continue...");
          break;
        }

        currentUser = matchedUser;
        currentUser.status = "active";

        await showLoginMenu(currentUser, bankService);
        currentUser = undefined;
        break;
      }

      case "3":
        console.log("Khuda Hafiz!");
        isRunning = false;
        rl.close();
        break;

      default:
        console.log("Invalid option!");
        await rl.question("\nPress Enter to continue...");
        break;
    }
  }
})();