// This exercise models balances and amounts as integer cents.
const USER = "Rose Thecat";
const USER_PIN = 1234;
const balances = new Map<string, number>([
  [USER, 15983],
  ["Sam", 0],
]);

function requirePin(pin: number): void {
  if (pin !== USER_PIN) {
    throw new Error("Incorrect PIN");
  }
}

function requireAmount(amount: number): void {
  if (!Number.isSafeInteger(amount) || amount <= 0) {
    throw new Error("Enter a positive amount in whole cents");
  }
}

function readBalance(account: string): number {
  const balance = balances.get(account);
  if (balance === undefined) {
    throw new Error("Account not found");
  }
  return balance;
}

function addAmount(balance: number, amount: number): number {
  const updatedBalance = balance + amount;
  if (!Number.isSafeInteger(updatedBalance)) {
    throw new Error("Balance limit exceeded");
  }
  return updatedBalance;
}

function balanceAfterDebit(amount: number): number {
  const balance = readBalance(USER);
  if (amount > balance) {
    throw new Error("Insufficient funds");
  }
  return balance - amount;
}

export function deposit(pin: number, amount: number): number {
  requirePin(pin);
  requireAmount(amount);

  const updatedBalance = addAmount(readBalance(USER), amount);
  balances.set(USER, updatedBalance);
  return updatedBalance;
}

export function withdraw(pin: number, amount: number): number {
  requirePin(pin);
  requireAmount(amount);

  const updatedBalance = balanceAfterDebit(amount);
  balances.set(USER, updatedBalance);
  return updatedBalance;
}

export function balanceCheck(pin: number): number {
  requirePin(pin);
  return readBalance(USER);
}

export function transfer(pin: number, amount: number, recipient: string): number {
  requirePin(pin);
  requireAmount(amount);

  if (recipient === USER) {
    throw new Error("Choose another recipient");
  }

  const senderBalance = balanceAfterDebit(amount);
  const recipientBalance = addAmount(readBalance(recipient), amount);

  balances.set(USER, senderBalance);
  balances.set(recipient, recipientBalance);
  return senderBalance;
}
