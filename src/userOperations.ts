import { rl } from "./rl.js";
import type { Account, Transaction } from "./types.js";
import { findByAcc } from "./utilsFunctions.js";

export async function checkBalance(currentUser:Account) :Promise<void> {
  console.clear()  //Clear the console

   console.log("================================");
    console.log("  YOUR ACCOUNT BALANCE:  ", currentUser?.balance);
    console.log("================================");

    console.log("Press Enter to Continue...")
    await rl.question("")
  
};

export async function depositMoney(currentUser:Account):Promise<void> {
     console.clear()

     const amount:number = Number(await rl.question("Enter the Amount(PKR): "))
     if(amount > 0){
      currentUser.balance += amount

      console.log("Amount Deposited Successfully!")
      console.log("\n\n\n \t Press Enter to Continue....")
      await rl.question("")
     }

}

export async function withdrawMoney(currentUser:Account):Promise<void> {
  console.clear()

  const amount:number = Number(await rl.question("Enter the amount(PKR): "))

  if(amount > 0 && amount <= currentUser.balance){
    currentUser.balance -= amount
    console.log("Money Withdrawn Successfully!")

    console.log("\n\n\n \t Press Enter to Continue....")
    await rl.question("")
  }

  else {
    console.log("Amount Exceeds your bank balance!")
    console.log("\n\n Press Enter to continue...")
    await rl.question("")
  }
}

export async function transferMoney(currentUser: Account): Promise<void> {
  console.clear();

  const accountNo: string = await rl.question("Enter Account No(Receiver): ");
  const user: Account | undefined = findByAcc(accountNo);

  if (!user) {
    console.log("User with that account Number does not exist! Try again...");
    console.log("\n\n\t Press Enter to Continue....");
    await rl.question("");
    return;
  }

  if (user.accountNo === currentUser.accountNo) {
    console.log("You cannot transfer money to your own account!");
    console.log("\n\n\t Press Enter to Continue....");
    await rl.question("");
    return;
  }

  let amount: number = Number(await rl.question("Enter Amount to Transfer: "));

  while (isNaN(amount) || amount <= 0 || amount > currentUser.balance) {
    if (amount > currentUser.balance) {
      console.log("Transfer Amount Exceeds Your Bank Balance!");
    } else {
      console.log("Please enter a valid positive amount!");
    }
    amount = Number(await rl.question("Enter Amount to Transfer: "));
  }

  currentUser.balance -= amount;
  user.balance        += amount;

  const senderTransactionObj: Transaction = {
    type: "sent",
    accountNo: user.accountNo,
    name: user.name,
    amount,
    date: new Date().toLocaleDateString(),
  };

  const receiverTransactionObj: Transaction = {
    type: "received",
    accountNo: currentUser.accountNo,
    name: currentUser.name,
    amount,
    date: new Date().toLocaleDateString(),
  };

  currentUser.transactions.push(senderTransactionObj);
  user.transactions.push(receiverTransactionObj);

  console.log("\n Transaction is taking place. Please wait...");
  
  // 2 second pause without breaking CLI execution to mimic real life transaction delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  console.log("Transaction Successful!");
  console.log("\n\n\t Press Enter to Continue....");
  await rl.question("");
}
export async function viewTransactions(currentUser:Account): Promise<void> {
  console.clear()

  const transactions = currentUser?.transactions

  if(transactions.length === 0){
    console.log("You dont have any transactions yet! Be the first one to do so...")
  }
  console.log("=================================")
  console.log("     YOUR TRANSACTIONS           ")
  console.log("=================================")

  
  transactions.forEach((transfer:Transaction, index):void => {
      console.log("\n\n")

      console.log("--------------------", index + 1, "--------------------")

      console.log("Date:  ", transfer.date, "   ", "Account No: ", transfer.accountNo  )
      console.log(transfer.type?.toLowerCase() === 'sent' ? "Sent To: " : "Received from: ", transfer.name)
      console.log("Amount: ", transfer.amount)

      console.log("----------------------------------")
  } )
  console.log("\n\n\n Press Enter to Continue...")
      await rl.question("")
}

export async function logoutUser(currentUser:Account|undefined) : Promise<void> {
  if(currentUser){
    currentUser.status="inactive"
  }

  console.log("Thank You for choosing TS Bank. See you soon....")

  console.log("\n\n Press Enter to Continue....")
  await rl.question("")
}