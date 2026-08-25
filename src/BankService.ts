import { User } from "./User.js";
import { Customer } from "./Customer.js";
import { Admin } from "./Admin.js";

export class BankService {
  private users: User[] = [
    new Admin("ADMIN-01", "Super Admin", "admin", "admin123", 9999),
    new Customer("ACC1", "Ali Khan", "ali", "123456", 1122, 5000),
  ];

  public getAllUsers(): User[] {
    return this.users;
  }

  public findByUsername(username: string): User | undefined {
    return this.users.find((u) => u.username === username);
  }

  public findByAccountNo(accountNo: string): User | undefined {
    return this.users.find(
      (u) => u.accountNo.toLowerCase() === accountNo.toLowerCase()
    );
  }

  public addCustomer(customer: Customer): void {
    this.users.push(customer);
  }

  public getNextAccountNo(): string {
    return `ACC${this.users.length + 1}`;
  }
}