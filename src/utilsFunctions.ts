import  { type Account, accounts } from './types.js';

export type safeAccount = Omit<Account, "password" | "pin"> //for sanitzing the account for admin view so that passwords and pins dont get there                 

export function findUser(name: string, pass: string): Account | undefined{
  
  const user = accounts.find((account) => account.username === name);
  return user;
};

export function findByAcc(accNo:string):Account| undefined{
  const user = accounts.find((account) => account.accountNo.toLowerCase() === accNo.toLowerCase());
  return user;
}
export function sanitizeAccount(acc: Account): safeAccount {
  const { pin, password, ...restAcc } = acc;
  return restAcc;
}

//generic util function so that admin can search by the key of choice
export function searchBy<T, K extends keyof T>(acc:T[], key:K, value:T[K]):T|undefined{
  return acc.find((user) => user[key] === value )
}