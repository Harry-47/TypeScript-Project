export interface Transaction {
type:'sent'|'received'
accountNo:string
name:string,
amount:number
date:string
}

export interface Account {
accountNo:string;
username:string;
password:string;
pin:number;

name:string;
balance:number

role: 'admin' | 'user'
status: 'active' | 'inactive'

transactions: Transaction[]
}

export const accounts: Account[] = [
  
  {
  accountNo: "ADMIN-01",
  username: "admin",
  password: "admin123",
  pin: 9999,
  name: "Super Admin",
  balance: 0,
  role: "admin",
  status: "active",
  transactions: []
}
]
