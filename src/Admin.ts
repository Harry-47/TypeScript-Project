import { User } from "./User.js";
import { Customer } from "./Customer.js";
import type { Transaction } from "./types.js";

export type SafeAccountData = {
  accountNo: string;
  name: string;
  username: string;
  role: string;
  status: string;
  balance?: number;
};

export class Admin extends User {
  constructor(
    accountNo: string,
    name: string,
    username: string,
    password: string,
    pin: number
  ) {
    super(accountNo, name, username, password, pin, "admin", "active");
  }

  // View accounts without exposing passwords/pins
  public viewAllAccounts(users: User[]): SafeAccountData[] {
    return users
      .filter((user) => user.role === "user")
      .map((user) => {
        const data: SafeAccountData = {
          accountNo: user.accountNo,
          name: user.name,
          username: user.username,
          role: user.role,
          status: user.status,
        };

        if (user instanceof Customer) {
          data.balance = user.balance;
        }

        return data;
      });
  }

  // Delete account logic
  public deleteAccount(users: User[], targetAccNo: string): boolean {
    const index = users.findIndex(
      (u) => u.accountNo.toLowerCase() === targetAccNo.toLowerCase()
    );

    if (index === -1) return false;
    if (users[index]?.role === "admin") return false;

    users.splice(index, 1);
    return true;
  }

  // Aggregate all transactions
  public getAllTransactions(users: User[]): Transaction[] {
    return users
      .filter((u): u is Customer => u instanceof Customer)
      .flatMap((cust) => cust.transactions);
  }
}