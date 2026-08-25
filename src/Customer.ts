import { User } from "./User.js";
import type { Transaction } from "./types.js";

export class Customer extends User {
  private _balance: number;
  public transactions: Transaction[];

  constructor(
    accountNo: string,
    name: string,
    username: string,
    password: string,
    pin: number,
    initialBalance: number = 0,
    transactions: Transaction[] = []
  ) {
    // Parent class constructor call
    super(accountNo, name, username, password, pin, "user", "active");
    this._balance = initialBalance;
    this.transactions = transactions;
  }

  // Getter for safe balance read
  public get balance(): number {
    return this._balance;
  }

  // Deposit Logic
  public deposit(amount: number): boolean {
    if (amount <= 0) return false;
    this._balance += amount;
    return true;
  }

  // Withdraw Logic
  public withdraw(amount: number): boolean {
    if (amount <= 0 || amount > this._balance) return false;
    this._balance -= amount;
    return true;
  }

  // Transfer Logic
  public transfer(receiver: Customer, amount: number): boolean {
    if (this.withdraw(amount)) {
      receiver.deposit(amount);

      const date = new Date().toLocaleDateString();

      this.transactions.push({
        type: "sent",
        accountNo: receiver.accountNo,
        name: receiver.name,
        amount,
        date,
      });

      receiver.transactions.push({
        type: "received",
        accountNo: this.accountNo,
        name: this.name,
        amount,
        date,
      });

      return true;
    }
    return false;
  }
}