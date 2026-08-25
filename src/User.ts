export type UserRole = "user" | "admin";
export type AccountStatus = "active" | "inactive";

export class User {
  constructor(
    public readonly accountNo: string,
    public name: string,
    public username: string,
    protected _password: string,
    protected _pin: number,
    public role: UserRole = "user",
    public status: AccountStatus = "active"
  ) {}

  // Helper method for credential verification (Encapsulation)
  public verifyPassword(inputPass: string): boolean {
    return this._password === inputPass;
  }

  public verifyPin(inputPin: number): boolean {
    return this._pin === inputPin;
  }
}

