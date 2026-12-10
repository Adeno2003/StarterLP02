# Manual review issue log

Line numbers refer to the original `bankOfTheNorth.ts`. Findings were recorded by reading the source before running ESLint. The potential failures below are predictions from the code.

| Location | Issue | Explanation | Suggested fix | Status |
| --- | --- | --- | --- | --- |
| 7–8 | Unused account name and array used as a balance | The account name is unused, and an array cannot act as one numeric account balance. | Use account names as keys for numeric balances. | Fixed |
| 12–16 | Deposit never updates the account | The addition targets a local parameter and the function returns the old balance. | Validate the amount, add it to the stored balance, and return the new balance. | Fixed |
| 23–27 | Withdrawal uses an undeclared variable and adds money | The operation ignores the amount, and there is no guard against overdrafts. | Subtract the requested amount only if the account has enough funds. | Fixed |
| 34–36 | Balance check skips PIN validation and contains dead code | The balance is returned to any caller and the message after the return can never run. | Require and check the PIN before returning the balance. Remove the unreachable statement. | Fixed |
| 40–42 | Transfer fails to use its PIN and reports success unconditionally | The withdrawal call passes the amount in the PIN position and omits the amount argument. No recipient account is credited. | Validate the PIN, amount, sender funds, and recipient, then debit and credit both accounts. | Fixed |
| 41, 43 | Unused result and incorrect return type | The withdrawal result is ignored, and the transfer returns a function instead of a balance. | Return the new sender balance after a successful transfer. | Fixed |
| 12, 23, 40 | Amounts have no domain validation | Negative amounts can reverse the intended operation and non-finite amounts can corrupt balances. | Accept only positive amounts in whole cents and guard additions against overflow. | Fixed |
| 23, 40 | Misspelled names | The withdrawal export and recipient parameter are harder to read. | Use `withdraw` and `recipient`. | Fixed |
