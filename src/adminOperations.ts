import { rl } from "./rl.js";
import { accounts, type Account, type Transaction } from "./types.js";
import { sanitizeAccount, type safeAccount, searchBy} from "./utilsFunctions.js";

export async function viewAllAccounts(currentUser: Account): Promise<void> {
  console.clear();
  if (currentUser.role.toLowerCase() !== "admin") {
    console.log("Access Denied! Admin only.");
    await rl.question("\nPress Enter to return...");
    return;
  }

  const safeAccounts: safeAccount[] = accounts
    .filter((acc) => acc.role === "user")
    .map(sanitizeAccount);

  console.log("================ ALL ACCOUNTS ================\n");
  if (safeAccounts.length === 0) {
    console.log("There are no users on your platform yet!");
  } else {
    console.table(safeAccounts);
  }

  console.log("\nPress Enter to return to menu...");
  await rl.question("");
}
export async function searchAccount():Promise<void>{
   let safeUser:safeAccount;  //to store the sanitized user for admin
   let targetUser:Account | undefined

  let option:number = Number(await rl.question("Search by 1) username or 2) Account No  ?"))
  if(option === 1){
    const name:string = await rl.question("Enter Username: ");
    targetUser  = searchBy(accounts, "username", name)
  }
  else if(option === 2){
    const accNo:string = await rl.question("Enter Acc No: ");
    targetUser  = searchBy(accounts, "accountNo", accNo)
  }
  else {
    console.log("Choose between 1 and 2 only!...")
    console.log("Press enter to continue!")
    await rl.question("")
  }


 if(targetUser){
   safeUser = sanitizeAccount(targetUser)
   console.log(safeUser)
   console.log("\n\n Press enter to continue!")
   await rl.question("")
 }
 else {
  console.log("User not found!")
  console.log("Press enter to continue...")
  await rl.question("")
 }
  
}

export async function deleteAccount():Promise<void>{
   let targetUser:Account | undefined

  let option:number = Number(await rl.question("Search by 1) username or 2) Account No  ?"))
  if(option === 1){
    const name:string = await rl.question("Enter Username: ");
    targetUser  = searchBy(accounts, "username", name)
  }
  else if(option === 2){
    const accNo:string = await rl.question("Enter Acc No: ");
    targetUser  = searchBy(accounts, "accountNo", accNo)
  }
  else {
    console.log("Choose between 1 and 2 only!...")
    console.log("Press enter to continue!")
    await rl.question("")
  }


 if (targetUser) {
  const index = accounts.indexOf(targetUser);
  if (index !== -1) {
    accounts.splice(index, 1); // deleted from array directly
    console.log("User removed successfully!");
  }
  console.log("Press Enter to continue...");
  await rl.question("");
}
 else {
  console.log("User not found!")
  console.log("Press enter to continue...")
  await rl.question("")
 }
}

export async function viewAllBankTransactions(): Promise<void> {
  console.clear();
  console.log("=================================");
  console.log("     ALL BANK TRANSACTIONS       ");
  console.log("=================================\n");

  // Saare accounts ki transactions ko merge/flatten karna
  const allTransactions: Transaction[] = accounts.flatMap(
    (acc) => acc.transactions
  );

  if (allTransactions.length === 0) {
    console.log("No transactions recorded across the bank yet!");
  } else {
    console.table(allTransactions);
  }

  console.log("\nPress Enter to return to Admin Menu...");
  await rl.question("");
}